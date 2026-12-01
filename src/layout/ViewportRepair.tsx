'use client';

import { useEffect } from 'react';

// How much shorter than the tallest height seen the screen must be to count as stuck, and how long to
// wait after the keyboard closes before looking (iOS settles its viewport in that time).
const SLACK = 20;
const WAIT = 150;
// Inputs that never open the keyboard.
const NO_KEYBOARD = new Set(['button', 'checkbox', 'color', 'file', 'image', 'radio', 'range', 'reset', 'submit']);

/** Opened from the Home Screen icon, not in a browser tab: the only place where the fault was seen. */
function standalone() {
  const ios = navigator as Navigator & { standalone?: boolean };
  return window.matchMedia('(display-mode: standalone)').matches || ios.standalone === true;
}

/** A field that opens the keyboard has the focus. */
function typing() {
  const el = document.activeElement;
  if (!(el instanceof HTMLElement)) return false;
  if (el.isContentEditable || el instanceof HTMLTextAreaElement) return true;
  return el instanceof HTMLInputElement && !NO_KEYBOARD.has(el.type);
}

/**
 * Puts the screen right after the keyboard closes, in an app opened from the Home Screen icon. There iOS
 * can leave the page shorter than the screen once the keyboard has gone, until the app is closed for good,
 * and whatever is fixed to the bottom (the bottom bar) stays raised by that much.
 *
 * Draws nothing. It remembers the tallest height the window has had (for each orientation); when the
 * keyboard has closed and the window is still clearly shorter, it takes the page out of layout for one
 * instant (`data-pb-reflow` on <html>, hidden by the stylesheet), so iOS measures the screen again. Once
 * per closing of the keyboard, and only once no sheet or dialog is open; it does nothing when the height is
 * right, and nothing in a browser tab.
 * Put it once in the frame of an installable app.
 */
export function ViewportRepair(): null {
  useEffect(() => {
    if (!standalone()) return;
    const tallest = { portrait: 0, landscape: 0 };
    let timer: ReturnType<typeof setTimeout> | undefined;
    // Set after a repair, cleared when the keyboard opens again or the app comes back: a repair that does
    // not help is not repeated.
    let repaired = false;
    // An open sheet or dialog, waited for: taking the page out of layout would reset its scrolling and its motion.
    let waitingOn: HTMLDialogElement | null = null;

    function orientation() {
      return window.innerWidth > window.innerHeight ? 'landscape' : 'portrait';
    }
    function remember() {
      const side = orientation();
      tallest[side] = Math.max(tallest[side], window.innerHeight);
    }

    function check() {
      timer = undefined;
      if (document.hidden || typing()) return;
      if (window.innerHeight >= tallest[orientation()] - SLACK) {
        remember();
        return;
      }
      if (repaired) return;
      const open = document.querySelector<HTMLDialogElement>('dialog[open]');
      if (open) {
        if (waitingOn !== open) {
          waitingOn?.removeEventListener('close', later);
          waitingOn = open;
          open.addEventListener('close', later, { once: true });
        }
        return;
      }
      waitingOn = null;
      repaired = true;
      const root = document.documentElement;
      const { scrollX, scrollY } = window;
      root.setAttribute('data-pb-reflow', '');
      // Reading a size forces the layout while the page is hidden: that is what makes iOS measure again.
      void root.offsetHeight;
      root.removeAttribute('data-pb-reflow');
      // Out of layout the page has no height: put it back where it was.
      window.scrollTo(scrollX, scrollY);
    }
    function later() {
      clearTimeout(timer);
      timer = setTimeout(check, WAIT);
    }
    // Focus moved: only a text field (the keyboard opening) allows a new repair.
    function keyboardOpens() {
      if (typing()) repaired = false;
    }
    function back() {
      if (document.visibilityState !== 'visible') return;
      repaired = false;
      later();
    }

    remember();
    document.addEventListener('focusin', keyboardOpens);
    document.addEventListener('focusout', later);
    document.addEventListener('visibilitychange', back);
    window.addEventListener('pageshow', back);
    window.visualViewport?.addEventListener('resize', later);
    return () => {
      clearTimeout(timer);
      waitingOn?.removeEventListener('close', later);
      document.removeEventListener('focusin', keyboardOpens);
      document.removeEventListener('focusout', later);
      document.removeEventListener('visibilitychange', back);
      window.removeEventListener('pageshow', back);
      window.visualViewport?.removeEventListener('resize', later);
    };
  }, []);
  return null;
}
