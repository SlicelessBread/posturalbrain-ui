import type { ReactNode } from 'react';
import { cx } from '../cx';
import { Icon } from '../Icon';

type TreeRowProps = {
  title: ReactNode;
  /** Facts after the state, separated by « · » ("3 contenuti", "Video in preparazione"). */
  meta?: ReactNode;
  /** Shown to the people the library is for. Said in words next to the dot. */
  published: boolean;
  /** The words for each state. */
  stateLabels?: { on: string; off: string };
  /** Depth in the tree: 0 a module, 1 inside it, 2 inside that. */
  level?: 0 | 1 | 2;
  /** Open only to some people: a lock after the title, named by `lockedLabel`. */
  locked?: boolean;
  lockedLabel?: string;
  /** Whether what is inside is shown. Leave it out for a row with nothing inside (no arrow). */
  expanded?: boolean;
  /** The arrow was pressed. */
  onToggle?: () => void;
  /** The row itself was pressed: open the item to change it. */
  onOpen?: () => void;
  /** Buttons at the end of the row, before the handle (an `IconButton` to add inside). */
  actions?: ReactNode;
  /** The handle that moves the row, from `SortableList`. */
  handle?: ReactNode;
  className?: string;
};

/**
 * One item of a tree that is put in order by hand (a library of modules and their contents): its
 * state, its title, the arrow that shows what is inside, what can be added to it and the handle that
 * moves it. Draws a `<div>`: it goes inside a `SortableList` item, with what it holds under it.
 */
export function TreeRow({
  title,
  meta,
  published,
  stateLabels = { on: 'Pubblicato', off: 'Non pubblicato' },
  level = 0,
  locked,
  lockedLabel = 'Riservato',
  expanded,
  onToggle,
  onOpen,
  actions,
  handle,
  className,
}: TreeRowProps) {
  const state = published ? stateLabels.on : stateLabels.off;
  // Several arrows in one list: each says which item it opens.
  const named = typeof title === 'string' ? ` «${title}»` : '';
  return (
    <div className={cx('pb-tree-row', level > 0 && `pb-tree-row--level-${level}`, className)}>
      {expanded === undefined ? (
        <span className="pb-tree-row__spacer" aria-hidden="true" />
      ) : (
        <button type="button" className="pb-tree-row__toggle" aria-expanded={expanded} aria-label={`${expanded ? 'Chiudi' : 'Apri'}${named}`} onClick={onToggle}>
          <Icon name="chevron-right" />
        </button>
      )}
      <button type="button" className="pb-tree-row__main" onClick={onOpen}>
        <span className="pb-tree-row__title text-body-strong">
          {title}
          {locked ? (
            <>
              {' '}
              <Icon name="lock" size="sm" />
              <span className="pb-sr-only">{`, ${lockedLabel}`}</span>
            </>
          ) : null}
        </span>
        <span className="pb-tree-row__meta text-label">
          <span className={cx('pb-tree-row__state', published && 'pb-tree-row__state--on')} aria-hidden="true" />
          {published ? <span className="pb-tree-row__state-word--on">{state}</span> : state}
          {meta ? <> · {meta}</> : null}
        </span>
      </button>
      {actions}
      {handle}
    </div>
  );
}
