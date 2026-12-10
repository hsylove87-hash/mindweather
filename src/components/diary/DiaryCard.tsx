import Link from "next/link";
import EmotionBadge from "@/components/diary/EmotionBadge";
import { EMOTION_THEMES } from "@/lib/emotion-theme";
import { kstParts } from "@/lib/date";
import type { MoodDiary } from "@/types/mood";

/** 타임라인의 한 줄. 왼쪽 날짜와 세로선이 시간의 흐름을 나타낸다. */
export default function DiaryCard({ diary }: { diary: MoodDiary }) {
  const theme = EMOTION_THEMES[diary.analysis.emotion];
  const date = kstParts(diary.createdAt);
  return (
    <Link
      href={`/diary/${diary.id}`}
      className="group grid grid-cols-[3.5rem_1fr] gap-x-4 rounded-xl transition-colors hover:bg-white/60 sm:grid-cols-[4.5rem_1fr] sm:gap-x-6"
    >
      <div className="pt-5 text-center">
        <span className="block font-serif text-3xl leading-none">{date.day}</span>
        <span className="mt-1.5 block text-xs text-ink-soft">{date.weekday}</span>
      </div>
      <div className="relative min-w-0 border-l border-line py-5 pr-3 pl-5 sm:pl-6">
        <span
          className="absolute top-[1.65rem] -left-[5px] h-2.5 w-2.5 rounded-full ring-2 ring-mist"
          style={{ backgroundColor: theme.glow }}
          aria-hidden
        />
        <EmotionBadge emotion={diary.analysis.emotion} />
        <h3 className="mt-2 font-serif text-xl leading-snug">{diary.title}</h3>
        <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-ink-soft">
          {diary.content}
        </p>
      </div>
    </Link>
  );
}
