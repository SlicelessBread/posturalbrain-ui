'use client';

import { useEffect, useLayoutEffect, useRef, useState, type KeyboardEvent, type PointerEvent, type ReactNode } from 'react';
import { cx } from '../cx';
import { Icon } from '../Icon';
import type { StyleWithVars } from '../types';

type SortableListProps<T> = {
  /** The items in their order. */
  items: readonly T[];
  /** A stable key for each item (its id). */
  keyOf: (item: T) => string | number;
  /**
   * Draws one item. `handle(label)` is the button that moves it, named by `label` ("Sposta «Respirazione»");
   * it is null while the list cannot be reordered.
   */
  children: (item: T, handle: (label: string) => ReactNode, index: number) => ReactNode;
  /** The person moved the item at `from` to `to` (indexes in `items`). Reorder the items, or the list snaps back. */
  onMove: (from: number, to: number) => void;
  /** No handles: the order cannot be changed (while a search narrows the list). */
  disabled?: boolean;
  /** Name of the list for assistive technology. */
  label?: string;
  className?: string;
};

type Drag = { from: number; to: number; pointer: number; startY: number; startScroll: number; tops: number[]; heights: number[]; offset: number };

/** How close to the top or bottom edge of the screen a dragged row starts scrolling the page, and how fast. */
const EDGE = 72;
const SCROLL_STEP = 12;

/** Where the dragged row would land, from the middle of where it is now. */
function target(drag: Drag): number {
  const middle = drag.tops[drag.from] + drag.offset + drag.heights[drag.from] / 2;
  let to = drag.from;
  for (let i = 0; i < drag.tops.length; i++) {
    const centre = drag.tops[i] + drag.heights[i] / 2;
    if (i < drag.from && middle < centre) return i;
    if (i > drag.from && middle > centre) to = i;
  }
  return to;
}

/**
 * A list whose items are put in order by hand: the handle is dragged with a finger or the mouse (the
 * row follows it and the others make room), or moved one place with the arrow keys. It draws a
 * `<ul>` of plain items; what an item draws (a `TreeRow` and what it holds) is the caller's.
 */
export function SortableList<T>({ items, keyOf, children, onMove, disabled, label, className }: SortableListProps<T>) {
  const list = useRef<HTMLUListElement>(null);
  const [drag, setDrag] = useState<Drag | null>(null);
  const [announce, setAnnounce] = useState('');
  // A handle moved by the keyboard keeps the focus where the item went.
  const refocus = useRef<string | number | null>(null);
  const scrolling = useRef<number | null>(null);
  const dragging = useRef(false);
  dragging.current = drag !== null;

  // The page must never keep scrolling by itself once the list is gone.
  useEffect(() => stopScrolling, []);

  // A drag is measured on the items as they were when it began: if they change under the finger (the
  // app refreshed them) or the order can no longer be changed, the drag is dropped, never applied to
  // another item. The handle may be gone, so its own events would never end it.
  const keys = items.map((item) => String(keyOf(item))).join('\u0000');
  useLayoutEffect(() => {
    if (!dragging.current) return;
    stopScrolling();
    setDrag(null);
  }, [keys, disabled]);

  useLayoutEffect(() => {
    if (refocus.current === null) return;
    const key = String(refocus.current);
    refocus.current = null;
    list.current?.querySelector<HTMLElement>(`:scope > li[data-key="${CSS.escape(key)}"] .pb-sortable__handle`)?.focus();
  });

  function stopScrolling() {
    if (scrolling.current !== null) cancelAnimationFrame(scrolling.current);
    scrolling.current = null;
  }

  function begin(event: PointerEvent<HTMLButtonElement>, index: number) {
    if (event.button !== 0 || !list.current) return;
    event.preventDefault();
    event.currentTarget.setPointerCapture(event.pointerId);
    const rows = [...list.current.children] as HTMLElement[];
    const scroll = window.scrollY;
    setDrag({
      from: index,
      to: index,
      pointer: event.pointerId,
      startY: event.clientY,
      startScroll: scroll,
      tops: rows.map((row) => row.getBoundingClientRect().top + scroll),
      heights: rows.map((row) => row.getBoundingClientRect().height),
      offset: 0,
    });
  }

  function follow(clientY: number) {
    setDrag((d) => {
      if (!d) return d;
      const next = { ...d, offset: clientY - d.startY + window.scrollY - d.startScroll };
      return { ...next, to: target(next) };
    });
  }

  function move(event: PointerEvent<HTMLButtonElement>) {
    if (!drag || event.pointerId !== drag.pointer) return;
    const y = event.clientY;
    follow(y);
    // Near an edge the page scrolls by itself, so a row can travel further than the screen.
    stopScrolling();
    const step = y < EDGE ? -SCROLL_STEP : y > window.innerHeight - EDGE ? SCROLL_STEP : 0;
    if (step === 0) return;
    const tick = () => {
      if (!dragging.current) return stopScrolling();
      window.scrollBy(0, step);
      follow(y);
      scrolling.current = requestAnimationFrame(tick);
    };
    scrolling.current = requestAnimationFrame(tick);
  }

  function end(event: PointerEvent<HTMLButtonElement>, cancelled: boolean) {
    if (!drag || event.pointerId !== drag.pointer) return;
    stopScrolling();
    setDrag(null);
    if (!cancelled && drag.to !== drag.from) {
      onMove(drag.from, drag.to);
      setAnnounce(`Posizione ${drag.to + 1} di ${items.length}`);
    }
  }

  function key(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const to = event.key === 'ArrowUp' ? index - 1 : event.key === 'ArrowDown' ? index + 1 : null;
    if (to === null || to < 0 || to >= items.length) return;
    event.preventDefault();
    refocus.current = keyOf(items[index]);
    onMove(index, to);
    setAnnounce(`Posizione ${to + 1} di ${items.length}`);
  }

  /** How far each row stands from its place: the dragged one with the finger, the others to make room. */
  function shift(index: number): number {
    if (!drag) return 0;
    if (index === drag.from) return drag.offset;
    const room = drag.heights[drag.from];
    if (drag.from < drag.to && index > drag.from && index <= drag.to) return -room;
    if (drag.from > drag.to && index >= drag.to && index < drag.from) return room;
    return 0;
  }

  return (
    <>
      <ul ref={list} className={cx('pb-sortable', className)} aria-label={label} data-sorting={drag ? '' : undefined}>
        {items.map((item, index) => {
          const handle = (name: string) =>
            disabled ? null : (
              <button
                type="button"
                className="pb-sortable__handle"
                aria-label={name}
                onPointerDown={(e) => begin(e, index)}
                onPointerMove={move}
                onPointerUp={(e) => end(e, false)}
                onPointerCancel={(e) => end(e, true)}
                onLostPointerCapture={(e) => end(e, true)}
                onKeyDown={(e) => key(e, index)}
                // A long press must not open the phone's menu or select text.
                onContextMenu={(e) => e.preventDefault()}
              >
                <Icon name="grip-vertical" />
              </button>
            );
          const offset = shift(index);
          return (
            <li
              key={keyOf(item)}
              data-key={String(keyOf(item))}
              data-dragging={drag?.from === index ? '' : undefined}
              style={offset ? ({ '--pb-shift': `${offset}px` } as StyleWithVars) : undefined}
            >
              {children(item, handle, index)}
            </li>
          );
        })}
      </ul>
      <span className="pb-sr-only" aria-live="polite">
        {announce}
      </span>
    </>
  );
}
