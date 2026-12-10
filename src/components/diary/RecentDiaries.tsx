import { connection } from "next/server";
import DiaryList from "@/components/diary/DiaryList";
import WeekStrip from "@/components/diary/WeekStrip";
import Alert from "@/components/ui/Alert";
import { AppError } from "@/lib/errors";
import { buildWeek } from "@/lib/week";
import { diaryService } from "@/services/diary-service";
import type { MoodDiary } from "@/types/mood";

export default async function RecentDiaries() {
  await connection(); // 요청 시점에 DB 조회
  let diaries: MoodDiary[] = [];
  let error: string | null = null;
  try {
    diaries = await diaryService.list();
  } catch (e) {
    console.error("[home] failed to load diaries", e);
    error =
      e instanceof AppError ? e.message : "일기를 불러오지 못했어요. 잠시 후 다시 시도해 주세요.";
  }

  if (error) return <Alert>{error}</Alert>;

  return (
    <div className="flex flex-col gap-14">
      <WeekStrip days={buildWeek(diaries, new Date())} />
      <section aria-labelledby="recent-title">
        <h2 id="recent-title" className="mb-4 font-serif text-xl font-bold">
          최근 일기
        </h2>
        <DiaryList diaries={diaries} />
      </section>
    </div>
  );
}
