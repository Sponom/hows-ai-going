import { LEVEL_META, type UsageLevel } from '../../shared/taxonomy';
import type { Dictionary } from '../i18n/translations';

interface LevelBreakdownProps {
  levelShares: [number, number, number, number];
  myLevel?: UsageLevel | null;
  compact?: boolean;
  t: Dictionary;
}

const LEVEL_ORDER: UsageLevel[] = [0, 1, 2, 3];

/**
 * Displays the 4-level AI usage frequency distribution (Never -> Every day)
 * using the canonical Viridis-inspired palette and highlights the user's category.
 */
export function LevelBreakdown({
  levelShares,
  myLevel = null,
  compact = false,
  t,
}: LevelBreakdownProps) {
  return (
    <div className={compact ? 'space-y-1.5' : 'space-y-2.5'}>
      <div
        className={`flex w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800 ${
          compact ? 'h-1.5 gap-px' : 'h-2 gap-0.5'
        }`}
        aria-hidden="true"
      >
        {LEVEL_ORDER.map((lvl) => {
          const pct = levelShares[lvl] ?? 0;
          if (pct <= 0) return null;
          return (
            <div
              key={lvl}
              style={{
                width: `${pct}%`,
                backgroundColor: LEVEL_META[lvl].color,
              }}
              className="h-full first:rounded-l-full last:rounded-r-full"
            />
          );
        })}
      </div>

      <div className={compact ? 'space-y-1' : 'space-y-1.5'}>
        {LEVEL_ORDER.map((lvl) => {
          const pct = levelShares[lvl] ?? 0;
          const isMine = myLevel === lvl;

          if (compact) {
            return (
              <div
                key={lvl}
                className={`flex items-center justify-between gap-1.5 text-[11px] leading-tight ${
                  isMine
                    ? 'font-bold text-sky-700 dark:text-sky-300'
                    : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                <span className="flex min-w-0 items-center gap-1">
                  <span
                    className="h-1.5 w-1.5 shrink-0 rounded-full"
                    style={{ backgroundColor: LEVEL_META[lvl].color }}
                  />
                  <span className="truncate">{t.levelLabels[lvl].title}</span>
                </span>
                <span className="num-tabular shrink-0 font-bold">{pct}%</span>
              </div>
            );
          }

          return (
            <div
              key={lvl}
              className={`flex items-center justify-between gap-2 rounded-xl px-2.5 py-1.5 text-xs ${
                isMine
                  ? 'bg-sky-50 ring-1 ring-sky-400/50 dark:bg-sky-500/15 dark:ring-sky-400/40'
                  : 'bg-white/80 dark:bg-slate-950/40'
              }`}
            >
              <div className="flex min-w-0 items-center gap-2">
                <span
                  className="h-2 w-2 shrink-0 rounded-full"
                  style={{ backgroundColor: LEVEL_META[lvl].color }}
                />
                <span className="shrink-0" aria-hidden="true">
                  {LEVEL_META[lvl].emoji}
                </span>
                <span
                  className={`truncate ${
                    isMine
                      ? 'font-bold text-slate-900 dark:text-white'
                      : 'font-medium text-slate-700 dark:text-slate-200'
                  }`}
                >
                  {t.levelLabels[lvl].title}
                </span>
                {isMine && (
                  <span className="shrink-0 rounded-full bg-sky-500/15 px-1.5 py-0.5 text-[10px] font-bold text-sky-700 dark:bg-sky-400/20 dark:text-sky-300">
                    {t.panelYourCategory}
                  </span>
                )}
              </div>
              <span className="num-tabular shrink-0 font-extrabold text-slate-900 dark:text-white">
                {pct}%
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
