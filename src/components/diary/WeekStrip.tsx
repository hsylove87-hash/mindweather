import Link from "next/link";
import WeatherGlyph from "@/components/diary/WeatherGlyph";
import { EMOTION_THEMES } from "@/lib/emotion-theme";
import type { WeekDay } from "@/lib/week";

/** 최근 7일의 마음 날씨. 기록한 날만 하늘색이 채워진다. */
export default function WeekStrip({ days }: { days: WeekDay[] }) {
  const written = days.filter((d) => d.emotion).length;
  return (
    <section aria-labelledby="week-title">
      <div className="flex items-baseline justify-between gap-4">
        <h2 id="week-title" className="font-serif text-xl font-bold">
          이번 주 마음 날씨
        </h2>
        <p className="text-sm text-ink-soft">7일 중 {written}일을 기록했어요</p>
      </div>
      <ol className="mt-5 grid grid-cols-7 gap-2 sm:gap-3">
        {days.map((d) => {
          const theme = d.emotion ? EMOTION_THEMES[d.emotion] : null;
          const label = `${d.month}월 ${d.day}일 ${theme ? theme.weather : "기록 없음"}`;
          const disc = (
            <span
              className={`flex aspect-square w-full items-center justify-center rounded-full ${
                theme ? "" : "border border-dashed border-ink/25"
              }`}
              style={theme ? { backgroundColor: theme.hex } : undefined}
            >
              {d.emotion && <WeatherGlyph emotion={d.emotion} className="h-3/5 w-3/5" />}
            </span>
          );
          return (
            <li key={d.key} className="flex flex-col items-center gap-2">
              {d.diaryId ? (
                <Link
                  href={`/diary/${d.diaryId}`}
                  aria-label={label}
                  className="w-full rounded-full transition-transform hover:scale-105"
                >
                  {disc}
                </Link>
              ) : (
                <span role="img" aria-label={label} className="w-full">
                  {disc}
                </span>
              )}
              <span
                className={`text-xs ${d.isToday ? "font-bold text-ink" : "text-ink-soft"}`}
              >
                {d.isToday ? "오늘" : d.weekday}
              </span>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
