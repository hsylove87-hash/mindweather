import DiaryCard from "@/components/diary/DiaryCard";
import type { MoodDiary } from "@/types/mood";

export default function DiaryList({ diaries }: { diaries: MoodDiary[] }) {
  if (diaries.length === 0) {
    return (
      <p className="rounded-3xl bg-white/60 py-10 text-center text-stone-400">
        아직 작성한 일기가 없어요. 첫 마음을 기록해 보세요 🌱
      </p>
    );
  }
  return (
    <ul className="grid gap-4 md:grid-cols-2">
      {diaries.map((d) => (
        <li key={d.id}>
          <DiaryCard diary={d} />
        </li>
      ))}
    </ul>
  );
}
