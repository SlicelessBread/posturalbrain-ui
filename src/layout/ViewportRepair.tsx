'use client';

import { useEffect } from 'react';

// How much shorter than the tallest height seen the screen must be to count as stuck, and how long to
// wait after the keyboard closes before looking (iOS settles its viewport in that time).
const SLACK = 20;
const WAIT = 150;

/** Opened from the Home Screen icon, not in a browser tab: the only place where the fault was seen. */
function standalone() {
  return window.matchMedia('(display-mode: standalone)').matches || (navigator as Navigator & { standalone?: boolean }).standalone === true;
}

/** A field that opens the keyboard has the focus. */
function typing() {
  const el = document.activeElement;
  if (!(el instanceof HTMLElement)) return false;
  if (el.isContentEditable || el instanceof HTMLTextAreaElement) return true;
  return el instanceof HTMLInputElement && !['button', 'checkbox', 'color', 'file', 'image', 'radio', 'range', 'reset', 'submit'].includes(el.type);
}

/**
 * Puts the screen right after the keyboard closes, in an app opened from the Home Screen icon. There iOS
 * can leave the page shorter than the screen once the keyboard has gone, until the app is closed for good,
 * and whatever is fixed to the bottom (the bottom bar) stays raised by that much.
 *
 * Draws nothing. It remembers the tallest height the window has had (for each orientation); when the
 * keyboard has closed and the window is still clearly shorter, it takes the page out of layout for one
 * instant (`data-pb-reflow` on <html>, hidden by the stylesheet), so iOS measures the screen again. Once
 * per closing of the keyboard; it does nothing when the height is right, and nothing in a browser tab.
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

    const orientation = () => (window.innerWidth > window.innerHeight ? 'landscape' : 'portrait');
    const remember = () => {
      const side = orientation();
      tallest[side] = Math.max(tallest[side], window.innerHeight);
    };

    function check() {
      timer = undefined;
      if (document.hidden || typing()) return;
      if (window.innerHeight >= tallest[orientation()] - SLACK) return remember();
      if (repaired) return;
      repaired = true;
      const root = document.documentElement;
      const { scrollX, scrollY } = window;
      root.setAttribute('data-pb-reflow', '');
      void root.offsetHeight;
      root.removeAttribute('data-pb-reflow');
      // Out of layout the page has no height: put it back where it was.
      window.scrollTo(scrollX, scrollY);
    }
    function later() {
      clearTimeout(timer);
      timer = setTimeout(check, WAIT);
    }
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
      document.removeEventListener('focusin', keyboardOpens);
      document.removeEventListener('focusout', later);
      document.removeEventListener('visibilitychange', back);
      window.removeEventListener('pageshow', back);
      window.visualViewport?.removeEventListener('resize', later);
    };
  }, []);
  return null;
}
