import { kstParts } from "@/lib/date";
import type { EmotionType } from "@/lib/emotion-theme";
import type { MoodDiary } from "@/types/mood";

export interface WeekDay {
  key: string;
  month: number;
  day: number;
  weekday: string;
  isToday: boolean;
  diaryId?: string;
  emotion?: EmotionType;
}

const DAY_MS = 24 * 60 * 60 * 1000;

/** 오늘을 포함한 최근 7일. 같은 날 여러 편이면 가장 최근 일기의 감정을 쓴다. */
export function buildWeek(diaries: MoodDiary[], now: Date): WeekDay[] {
  const latestByDay = new Map<string, MoodDiary>();
  for (const d of diaries) {
    const key = kstParts(d.createdAt).key;
    const prev = latestByDay.get(key);
    if (!prev || prev.createdAt < d.createdAt) latestByDay.set(key, d);
  }
  const todayKey = kstParts(now).key;

  return Array.from({ length: 7 }, (_, i) => {
    const p = kstParts(new Date(now.getTime() - (6 - i) * DAY_MS));
    const diary = latestByDay.get(p.key);
    return {
      key: p.key,
      month: p.month,
      day: p.day,
      weekday: p.weekday,
      isToday: p.key === todayKey,
      diaryId: diary?.id,
      emotion: diary?.analysis.emotion,
    };
  });
}
