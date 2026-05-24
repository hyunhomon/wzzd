import { useEffect, useRef, useState } from 'react';

/**
 * useKeyboardHeight
 * - Returns the estimated height of the on-screen (virtual) keyboard on mobile browsers.
 * - Uses VisualViewport when available, falls back to window.innerHeight deltas.
 *
 * Notes:
 * - Web keyboard APIs are inconsistent across platforms/browsers. This hook provides a best-effort estimate.
 * - On iOS Safari, `visualViewport.height` shrinks when the keyboard opens.
 * - On Android Chrome, behavior is similar but can differ based on URL bar and UI.
 */
export function useKeyboardHeight() {
  const [keyboardHeight, setKeyboardHeight] = useState(0);
  const [isOpen, setIsOpen] = useState(false);

  // Baseline layout viewport height to compare against for fallback
  const baseLayoutHeightRef = useRef<number | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return; // SSR guard

    // Capture baseline height at mount
    if (baseLayoutHeightRef.current == null) {
      baseLayoutHeightRef.current = window.innerHeight;
    }

    const hasVisualViewport = typeof window.visualViewport !== 'undefined';

    const computeFromVisualViewport = () => {
      const vv = window.visualViewport!;
      const layoutVH = window.innerHeight; // layout viewport height

      // Estimate keyboard height.
      // Some browsers report vv.offsetTop when UI pushes the visual viewport down.
      // Use both variations and pick the max to be safer.
      const candidateA = layoutVH - vv.height; // common iOS approach
      const candidateB = layoutVH - (vv.height + (vv.offsetTop || 0));
      const est = Math.max(0, Math.round(Math.max(candidateA, candidateB)));

      return est;
    };

    const computeFromWindowDelta = () => {
      const base = baseLayoutHeightRef.current ?? window.innerHeight;
      const delta = Math.max(0, Math.round(base - window.innerHeight));
      return delta;
    };

    const isEditableFocused = () => {
      const ae = document.activeElement as HTMLElement | null;
      if (!ae) return false;
      const tag = ae.tagName.toLowerCase();
      const editable =
        tag === 'input' ||
        tag === 'textarea' ||
        ae.isContentEditable ||
        ae.getAttribute('role') === 'textbox';
      return editable;
    };

    const update = () => {
      let est = 0;
      if (hasVisualViewport) {
        est = computeFromVisualViewport();
      } else {
        est = computeFromWindowDelta();
      }

      // Heuristic: treat as open if height > 50px normally,
      // but if an editable is focused, allow a smaller threshold (e.g., > 10px)
      const threshold = isEditableFocused() ? 10 : 50;
      const open = est > threshold;
      setKeyboardHeight(open ? est : 0);
      setIsOpen(open);
    };

    // Initial compute after a tick to allow browser to settle
    const id = window.setTimeout(update, 0);

    // Listeners
    const vv = window.visualViewport;
    if (vv) {
      vv.addEventListener('resize', update);
      vv.addEventListener('scroll', update); // iOS sometimes fires scroll while keyboard animates
    }
    window.addEventListener('resize', update);
    window.addEventListener('orientationchange', update);

    // On focus/blur events, keyboard can toggle without resize in some cases
    window.addEventListener('focus', update, true);
    window.addEventListener('blur', update, true);

    return () => {
      window.clearTimeout(id);
      if (vv) {
        vv.removeEventListener('resize', update);
        vv.removeEventListener('scroll', update);
      }
      window.removeEventListener('resize', update);
      window.removeEventListener('orientationchange', update);
      window.removeEventListener('focus', update, true);
      window.removeEventListener('blur', update, true);
    };
  }, []);

  return keyboardHeight;
}

export default useKeyboardHeight;
