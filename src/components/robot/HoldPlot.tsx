/**
 * The hold test from the project report. The points are the report's own plot,
 * cut out as a mask so they take the theme's colour; only the axes and labels
 * are drawn here. The image spans RANGE, measured off the original axes.
 */
const RANGE = { from: -5.2, to: 117.7, max: 60 };
const STEADY = { from: 43.8, to: 87.5 };

const x = (seconds: number) => `${((seconds - RANGE.from) / (RANGE.to - RANGE.from)) * 100}%`;
const y = (mm: number) => `${(mm / RANGE.max) * 100}%`;
const mask = "url(/ball-balancing-robot/hold-test.png) 0 0 / 100% 100% no-repeat";

export function HoldPlot() {
  return (
    <div className="text-[12px] leading-none text-muted">
      <p className="mb-3">distance from centre (mm)</p>
      <div
        role="img"
        aria-label="Distance of the ball from the plate centre over a 112 second run. For the first 44 seconds it swings between 0 and 60 mm with gaps where the ball was lost. From 44 to 88 seconds it stays mostly under 12 mm, except for one excursion to about 45 mm at 68 seconds."
        className="relative ml-7 aspect-[630/307] border-b border-l border-ink/40"
      >
        <div
          className="absolute inset-y-0 bg-accent/15"
          style={{ left: x(STEADY.from), width: `calc(${x(STEADY.to)} - ${x(STEADY.from)})` }}
        />
        <div className="absolute inset-0 bg-ink" style={{ mask, WebkitMask: mask }} />
        <span className="absolute top-2 text-accent" style={{ left: `calc(${x(STEADY.from)} + 6px)` }}>
          44 s interval
        </span>
        {[0, 20, 40, 60].map((mm) => (
          <span key={mm} className="absolute right-full mr-1.5 translate-y-1/2" style={{ bottom: y(mm) }}>
            {mm}
          </span>
        ))}
        {[0, 20, 40, 60, 80, 100].map((s) => (
          <span key={s} className="absolute top-full mt-1.5 -translate-x-1/2" style={{ left: x(s) }}>
            {s}
          </span>
        ))}
      </div>
      <p className="mt-7 text-right">time (s)</p>
    </div>
  );
}
