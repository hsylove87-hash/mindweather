import Link from "next/link";
import Card from "@/components/ui/Card";
import EmotionBadge from "@/components/diary/EmotionBadge";
import { EMOTION_THEMES } from "@/lib/emotion-theme";
import { formatShortDate } from "@/lib/date";
import type { MoodDiary } from "@/types/mood";

export default function DiaryCard({ diary }: { diary: MoodDiary }) {
  const theme = EMOTION_THEMES[diary.analysis.emotion];
  return (
    <Link href={`/diary/${diary.id}`} className="block">
      <Card className="relative overflow-hidden transition-shadow hover:shadow-md">
        <span className={`absolute inset-y-0 left-0 w-1.5 ${theme.dot}`} aria-hidden />
        <div className="flex items-center justify-between gap-3">
          <time className="text-sm text-stone-400">{formatShortDate(diary.createdAt)}</time>
          <EmotionBadge emotion={diary.analysis.emotion} />
        </div>
        <h3 className="mt-3 text-lg font-bold text-stone-800">{diary.title}</h3>
        <p className="mt-1 line-clamp-2 text-sm leading-relaxed text-stone-500">
          {diary.content}
        </p>
      </Card>
    </Link>
  );
}
