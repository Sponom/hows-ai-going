import { useEffect, useRef, useState, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { usePopoverPosition } from '../hooks/usePopoverPosition';

interface TooltipProps {
  label: string;
  side?: 'top' | 'bottom' | 'left' | 'right';
  align?: 'center' | 'start' | 'end';
  wrap?: boolean;
  interactive?: boolean;
  className?: string;
  children: ReactNode;
}

/**
 * Viewport-aware tooltip rendered via portal. Supports desktop pointer hover,
 * keyboard focus-visible, and optional tap-to-toggle for touch devices.
 */
export function Tooltip({
  label,
  side = 'top',
  align = 'center',
  wrap = false,
  interactive = false,
  className = '',
  children,
}: TooltipProps) {
  const triggerRef = useRef<HTMLSpanElement | null>(null);
  const tooltipRef = useRef<HTMLSpanElement | null>(null);
  const [hoverOpen, setHoverOpen] = useState(false);
  const [tapOpen, setTapOpen] = useState(false);

  const isOpen = hoverOpen || (interactive && tapOpen);

  const pos = usePopoverPosition({
    open: isOpen,
    anchorRef: triggerRef,
    popoverRef: tooltipRef,
    preferredSide: side,
    preferredAlign: align,
    gap: 8,
    padding: 12,
  });

  useEffect(() => {
    if (!interactive || !tapOpen) return;

    const handlePointerDown = (e: PointerEvent) => {
      const target = e.target as Node;
      if (
        triggerRef.current?.contains(target) ||
        tooltipRef.current?.contains(target)
      ) {
        return;
      }
      setTapOpen(false);
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setTapOpen(false);
    };

    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [interactive, tapOpen]);

  return (
    <span
      ref={triggerRef}
      className={`relative inline-flex ${className}`}
      onPointerEnter={(e) => {
        if (e.pointerType !== 'touch') {
          setHoverOpen(true);
        }
      }}
      onPointerLeave={(e) => {
        if (e.pointerType !== 'touch') {
          setHoverOpen(false);
        }
      }}
      onFocus={(e) => {
        try {
          if (e.target instanceof HTMLElement && e.target.matches(':focus-visible')) {
            setHoverOpen(true);
          }
        } catch {
          // ignore
        }
      }}
      onBlur={() => setHoverOpen(false)}
      onClick={
        interactive
          ? (e) => {
              e.stopPropagation();
              setTapOpen((v) => !v);
            }
          : undefined
      }
    >
      {children}
      {isOpen &&
        typeof document !== 'undefined' &&
        createPortal(
          <span
            ref={tooltipRef}
            role="tooltip"
            style={{
              top: pos.top,
              left: pos.left,
              visibility: pos.ready ? 'visible' : 'hidden',
            }}
            className={`pointer-events-none fixed z-[70] max-w-[calc(100vw-24px)] rounded-lg bg-slate-900 px-2.5 py-1.5 text-[11px] font-semibold text-white shadow-lg dark:bg-slate-100 dark:text-slate-900 ${
              wrap
                ? 'w-56 whitespace-normal text-left leading-snug'
                : 'whitespace-nowrap'
            }`}
          >
            {label}
          </span>,
          document.body,
        )}
    </span>
  );
}
