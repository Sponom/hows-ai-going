import { useEffect, useRef, useState, type MouseEvent, type PointerEvent } from 'react';

/**
 * Keeps a modal mounted briefly after `open` flips to false so exit animations
 * (slide-down on mobile, scale/fade-out on desktop) can finish cleanly.
 */
export function useAnimatedModal(open: boolean, exitMs = 210) {
  const [mounted, setMounted] = useState(open);

  useEffect(() => {
    if (open) {
      setMounted(true);
      return;
    }
    const timer = window.setTimeout(() => setMounted(false), exitMs);
    return () => window.clearTimeout(timer);
  }, [open, exitMs]);

  return {
    mounted: open || mounted,
    closing: !open && mounted,
  };
}

/**
 * Closes a modal only when both pointerdown and click happened directly on the backdrop,
 * preventing accidental dismissal when dragging text selection outside the modal.
 */
export function useBackdropClose(onClose: () => void) {
  const pointerDownOnBackdrop = useRef(false);

  return {
    onPointerDown: (e: PointerEvent<HTMLElement>) => {
      pointerDownOnBackdrop.current = e.target === e.currentTarget;
    },
    onClick: (e: MouseEvent<HTMLElement>) => {
      const shouldClose =
        pointerDownOnBackdrop.current && e.target === e.currentTarget;
      pointerDownOnBackdrop.current = false;
      if (shouldClose) onClose();
    },
  };
}
