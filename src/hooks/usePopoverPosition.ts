import { useLayoutEffect, useState, type RefObject } from 'react';

export type PopoverSide = 'top' | 'bottom' | 'left' | 'right';
export type PopoverAlign = 'start' | 'center' | 'end';

interface UsePopoverPositionOptions {
  open: boolean;
  anchorRef: RefObject<HTMLElement | null>;
  popoverRef: RefObject<HTMLElement | null>;
  preferredSide?: PopoverSide;
  preferredAlign?: PopoverAlign;
  gap?: number;
  padding?: number;
}

export interface PopoverPosition {
  top: number;
  left: number;
  maxHeight?: number;
  ready: boolean;
}

const INITIAL_POS: PopoverPosition = {
  top: 0,
  left: 0,
  maxHeight: undefined,
  ready: false,
};

/**
 * Computes fixed viewport coordinates for a portaled tooltip or popover,
 * automatically flipping across the anchor when space runs short and
 * clamping within the visible viewport edges.
 */
export function usePopoverPosition({
  open,
  anchorRef,
  popoverRef,
  preferredSide = 'top',
  preferredAlign = 'center',
  gap = 8,
  padding = 12,
}: UsePopoverPositionOptions): PopoverPosition {
  const [pos, setPos] = useState<PopoverPosition>(INITIAL_POS);

  useLayoutEffect(() => {
    if (!open) {
      setPos(INITIAL_POS);
      return;
    }

    const update = () => {
      const anchorEl = anchorRef.current;
      const popoverEl = popoverRef.current;
      if (!anchorEl || !popoverEl) return;

      const anchor = anchorEl.getBoundingClientRect();
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const popWidth = Math.min(
        popoverEl.offsetWidth || popoverEl.getBoundingClientRect().width,
        Math.max(120, vw - padding * 2),
      );
      const naturalHeight =
        popoverEl.scrollHeight ||
        popoverEl.offsetHeight ||
        popoverEl.getBoundingClientRect().height;

      if (preferredSide === 'top' || preferredSide === 'bottom') {
        const spaceAbove = Math.max(0, anchor.top - padding - gap);
        const spaceBelow = Math.max(0, vh - anchor.bottom - padding - gap);

        let chosenSide: 'top' | 'bottom' = preferredSide;
        if (preferredSide === 'top' && naturalHeight > spaceAbove && spaceBelow > spaceAbove) {
          chosenSide = 'bottom';
        } else if (
          preferredSide === 'bottom' &&
          naturalHeight > spaceBelow &&
          spaceAbove > spaceBelow
        ) {
          chosenSide = 'top';
        }

        const chosenSpace = chosenSide === 'top' ? spaceAbove : spaceBelow;
        const needsScroll = naturalHeight > chosenSpace;
        const maxHeight = needsScroll
          ? Math.max(120, Math.floor(chosenSpace))
          : undefined;
        const renderedHeight = maxHeight ? Math.min(naturalHeight, maxHeight) : naturalHeight;

        let top =
          chosenSide === 'top'
            ? anchor.top - gap - renderedHeight
            : anchor.bottom + gap;
        top = Math.max(padding, Math.min(vh - renderedHeight - padding, top));

        let left =
          preferredAlign === 'start'
            ? anchor.left
            : preferredAlign === 'end'
              ? anchor.right - popWidth
              : anchor.left + anchor.width / 2 - popWidth / 2;
        left = Math.max(padding, Math.min(vw - popWidth - padding, left));

        setPos({ top, left, maxHeight, ready: true });
        return;
      }

      // Horizontal sides ('left' | 'right')
      const spaceLeft = Math.max(0, anchor.left - padding - gap);
      const spaceRight = Math.max(0, vw - anchor.right - padding - gap);

      let chosenSide: 'left' | 'right' = preferredSide;
      if (preferredSide === 'left' && popWidth > spaceLeft && spaceRight > spaceLeft) {
        chosenSide = 'right';
      } else if (
        preferredSide === 'right' &&
        popWidth > spaceRight &&
        spaceLeft > spaceRight
      ) {
        chosenSide = 'left';
      }

      let left =
        chosenSide === 'left'
          ? anchor.left - gap - popWidth
          : anchor.right + gap;
      left = Math.max(padding, Math.min(vw - popWidth - padding, left));

      const maxHeight =
        naturalHeight > vh - padding * 2
          ? Math.max(120, Math.floor(vh - padding * 2))
          : undefined;
      const renderedHeight = maxHeight ? Math.min(naturalHeight, maxHeight) : naturalHeight;
      let top = anchor.top + anchor.height / 2 - renderedHeight / 2;
      top = Math.max(padding, Math.min(vh - renderedHeight - padding, top));

      setPos({ top, left, maxHeight, ready: true });
    };

    update();
    window.addEventListener('resize', update);
    window.addEventListener('scroll', update, true);
    return () => {
      window.removeEventListener('resize', update);
      window.removeEventListener('scroll', update, true);
    };
  }, [open, anchorRef, popoverRef, preferredSide, preferredAlign, gap, padding]);

  return pos;
}
