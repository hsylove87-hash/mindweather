import { connection } from "next/server";
import DiaryList from "@/components/diary/DiaryList";
import { AppError } from "@/lib/errors";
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

  if (error) {
    return (
      <p role="alert" className="rounded-3xl bg-white/60 p-6 text-center text-sm text-rose-700">
        {error}
      </p>
    );
  }
  return <DiaryList diaries={diaries} />;
}
