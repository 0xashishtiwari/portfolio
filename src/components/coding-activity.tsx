"use client";

import { useEffect, useMemo, useState, type CSSProperties } from "react";
import { Flame } from "lucide-react";
import { DATA } from "@/data/resume";
import { Icons } from "@/components/icons";

type Contribution = {
  date: string; // YYYY-MM-DD
  count: number;
  level: number; // 0–4
};

const CELL = 10;
// 12px step keeps the full year (53 weeks) inside the card at desktop
// widths instead of overflowing into a hidden horizontal scroll.
const STEP = CELL + 2;
const ROWS = 7;
// One loop crosses ~370 cells: 9s was ~41 cells/s (a blur). 30s is a
// calm ~12 cells/s, and the eat ripple below is tuned to match.
const SNAKE_SECONDS = 30;
// Snake body length, in pathLength units (1000 = whole path):
// ~17 cells behind the head, instead of the previous ~55-cell bar.
const TRAIL_LENGTH = 45;
const MONTHS = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

const username = DATA.contact.social.GitHub.url.split("/").pop() ?? "";

function buildWeeks(contributions: Contribution[]) {
  const firstWeekday = new Date(
    `${contributions[0].date}T00:00:00Z`
  ).getUTCDay();
  const padded: (Contribution | null)[] = [
    ...Array.from({ length: firstWeekday }, () => null),
    ...contributions,
  ];
  const weeks: (Contribution | null)[][] = [];
  for (let i = 0; i < padded.length; i += ROWS) {
    weeks.push(padded.slice(i, i + ROWS));
  }
  return weeks;
}

function serpentinePath(weekCount: number) {
  const points: string[] = [];
  for (let row = 0; row < ROWS; row++) {
    const cols =
      row % 2 === 0
        ? Array.from({ length: weekCount }, (_, c) => c)
        : Array.from({ length: weekCount }, (_, c) => weekCount - 1 - c);
    for (const col of cols) {
      points.push(`${col * STEP + CELL / 2},${row * STEP + CELL / 2}`);
    }
  }
  return `M ${points.join(" L ")}`;
}

export default function CodingActivity() {
  const [contributions, setContributions] = useState<Contribution[] | null>(
    null
  );
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let cancelled = false;
    fetch(
      `https://github-contributions-api.jogruber.de/v4/${username}?y=last`
    )
      .then((res) => {
        if (!res.ok) throw new Error("contributions fetch failed");
        return res.json();
      })
      .then((json) => {
        if (cancelled) return;
        if (Array.isArray(json?.contributions)) {
          setContributions(json.contributions);
        } else {
          setFailed(true);
        }
      })
      .catch(() => {
        if (!cancelled) setFailed(true);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const stats = useMemo(() => {
    if (!contributions) return null;
    let total = 0;
    let longest = 0;
    let run = 0;
    for (const day of contributions) {
      total += day.count;
      run = day.count > 0 ? run + 1 : 0;
      if (run > longest) longest = run;
    }
    return { total, longest };
  }, [contributions]);

  const graph = useMemo(() => {
    if (!contributions || contributions.length === 0) return null;
    const weeks = buildWeeks(contributions);
    const weekCount = weeks.length;
    const width = (weekCount - 1) * STEP + CELL;
    const height = (ROWS - 1) * STEP + CELL;

    const monthLabels: { col: number; label: string }[] = [];
    let prevMonth = -1;
    weeks.forEach((week, col) => {
      const first = week.find(Boolean);
      if (!first) return;
      const month = Number(first.date.slice(5, 7)) - 1;
      if (month !== prevMonth) {
        monthLabels.push({ col, label: MONTHS[month] });
        prevMonth = month;
      }
    });

    return {
      weeks,
      weekCount,
      width,
      height,
      monthLabels,
      path: serpentinePath(weekCount),
    };
  }, [contributions]);

  if (failed) return null;

  if (!graph || !stats) {
    return (
      <div className="border border-dashed border-border p-4 sm:p-5" aria-label="Loading GitHub activity">
        <div className="h-4 w-44 animate-pulse rounded bg-secondary motion-reduce:animate-none" />
        <div className="mt-4 h-[104px] w-full animate-pulse rounded-lg bg-secondary/60 motion-reduce:animate-none" />
      </div>
    );
  }

  const { weeks, weekCount, width, height, monthLabels, path } = graph;
  const totalCells = weekCount * ROWS;

  return (
    <div className="border border-dashed border-border p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
        <a
          href={DATA.contact.social.GitHub.url}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center gap-2 text-sm font-medium text-foreground transition-colors hover:text-accent-solid focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none"
        >
          <Icons.github
            className="size-4.5 transition-transform duration-200 ease-out group-hover:-translate-y-px motion-reduce:transition-none"
            aria-hidden
          />
          @{username}
          <span className="font-normal text-muted-foreground">
            on GitHub
          </span>
        </a>
        <p className="inline-flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-muted-foreground">
          <span className="tabular-nums">
            <span className="font-semibold text-foreground">
              {stats.total.toLocaleString("en-US")}
            </span>{" "}
            contributions
          </span>
          <span aria-hidden>·</span>
          <span className="inline-flex items-center gap-1">
            <Flame className="size-4 text-accent-solid" aria-hidden />
            <span className="font-semibold tabular-nums text-foreground">
              {stats.longest}-day
            </span>{" "}
            longest streak
          </span>
        </p>
      </div>

      <p className="sr-only">
        {stats.total} GitHub contributions in the last year, with a longest
        streak of {stats.longest} days.
      </p>

      <div className="mt-4 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        <div className="flex w-max gap-2">
          {/* Weekday labels */}
          <div
            className="relative mt-4 w-6 shrink-0 text-[9px] leading-none text-muted-foreground/80"
            style={{ height }}
            aria-hidden
          >
            {[
              { row: 1, label: "Mon" },
              { row: 3, label: "Wed" },
              { row: 5, label: "Fri" },
            ].map(({ row, label }) => (
              <span
                key={label}
                className="absolute left-0"
                style={{ top: row * STEP + 1 }}
              >
                {label}
              </span>
            ))}
          </div>

          <div>
            {/* Month labels */}
            <div className="relative h-4" aria-hidden>
              {monthLabels.map(({ col, label }) => (
                <span
                  key={`${col}-${label}`}
                  className="absolute text-[10px] leading-none text-muted-foreground/80"
                  style={{ left: col * STEP }}
                >
                  {label}
                </span>
              ))}
            </div>

            {/* Graph + snake */}
            <div
              className="relative"
              style={
                {
                  width,
                  height,
                  "--snake-dur": `${SNAKE_SECONDS}s`,
                } as CSSProperties
              }
            >
              <div aria-hidden className="absolute inset-0">
                {weeks.flatMap((week, col) =>
                  week.map((day, row) => {
                    if (!day) return null;
                    const order =
                      row * weekCount +
                      (row % 2 === 0 ? col : weekCount - 1 - col);
                    return (
                      <span
                        key={`${col}-${row}`}
                        className="contrib-eat absolute rounded-[2px]"
                        style={{
                          left: col * STEP,
                          top: row * STEP,
                          width: CELL,
                          height: CELL,
                          backgroundColor: `var(--contrib-${day.level})`,
                          animationDelay: `-${(
                            (order / totalCells) *
                            SNAKE_SECONDS
                          ).toFixed(3)}s`,
                        }}
                      />
                    );
                  })
                )}
              </div>

              <svg
                aria-hidden
                viewBox={`0 0 ${width} ${height}`}
                className="pointer-events-none absolute inset-0 h-full w-full motion-reduce:hidden"
              >
                <path
                  d={path}
                  fill="none"
                  stroke="var(--accent-solid)"
                  strokeWidth={3}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  opacity={0.35}
                  pathLength={1000}
                  strokeDasharray={`${TRAIL_LENGTH} ${1000 - TRAIL_LENGTH}`}
                >
                  <animate
                    attributeName="stroke-dashoffset"
                    from={TRAIL_LENGTH}
                    to={TRAIL_LENGTH - 1000}
                    dur={`${SNAKE_SECONDS}s`}
                    repeatCount="indefinite"
                  />
                </path>
                <g>
                  {/* rotate="auto" keeps the eyes facing the direction of
                      travel (they pointed backwards on right-to-left rows) */}
                  <animateMotion
                    dur={`${SNAKE_SECONDS}s`}
                    repeatCount="indefinite"
                    path={path}
                    rotate="auto"
                  />
                  <circle
                    r={5.5}
                    fill="var(--accent-solid)"
                    stroke="rgba(255,255,255,0.4)"
                    strokeWidth={1}
                  />
                  <circle cx={2.2} cy={-2.1} r={1.3} fill="#ffffff" />
                  <circle cx={2.2} cy={2.1} r={1.3} fill="#ffffff" />
                </g>
              </svg>
            </div>
          </div>
        </div>
      </div>

      <div
        className="mt-3 flex items-center justify-end gap-1.5 text-[11px] text-muted-foreground"
        aria-hidden
      >
        <span>Less</span>
        {[0, 1, 2, 3, 4].map((level) => (
          <span
            key={level}
            className="size-2.5 rounded-[2px]"
            style={{ backgroundColor: `var(--contrib-${level})` }}
          />
        ))}
        <span>More</span>
      </div>
    </div>
  );
}
