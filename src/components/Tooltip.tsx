import type { ReactNode } from 'react';

interface TooltipProps {
  label: string;
  side?: 'top' | 'bottom' | 'left' | 'right';
  align?: 'center' | 'start' | 'end';
  wrap?: boolean;
  children: ReactNode;
}

const SIDE_CLASSES: Record<NonNullable<TooltipProps['side']>, string> = {
  top: 'bottom-full mb-2',
  bottom: 'top-full mt-2',
  left: 'right-full top-1/2 -translate-y-1/2 mr-2',
  right: 'left-full top-1/2 -translate-y-1/2 ml-2',
};

const ALIGN_CLASSES: Record<NonNullable<TooltipProps['align']>, string> = {
  center: 'left-1/2 -translate-x-1/2',
  start: 'left-0',
  end: 'right-0',
};

/**
 * Lightweight hover (desktop pointer only) + keyboard focus-visible tooltip.
 * Never triggers on mouse click or touch tap.
 */
export function Tooltip({
  label,
  side = 'top',
  align = 'center',
  wrap = false,
  children,
}: TooltipProps) {
  const posClass =
    side === 'top' || side === 'bottom'
      ? `${SIDE_CLASSES[side]} ${ALIGN_CLASSES[align]}`
      : SIDE_CLASSES[side];

  return (
    <span className="group/tip relative inline-flex">
      {children}
      <span
        role="tooltip"
        className={`pointer-events-none absolute z-50 rounded-lg bg-slate-900 px-2.5 py-1.5 text-[11px] font-semibold text-white opacity-0 shadow-lg transition-opacity duration-150 [@media(hover:hover)]:group-hover/tip:opacity-100 group-has-[:focus-visible]/tip:opacity-100 dark:bg-slate-100 dark:text-slate-900 ${
          wrap
            ? 'w-56 whitespace-normal text-left leading-snug'
            : 'whitespace-nowrap'
        } ${posClass}`}
      >
        {label}
      </span>
    </span>
  );
}
