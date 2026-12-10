import DiaryCard from "@/components/diary/DiaryCard";
import { ButtonLink } from "@/components/ui/Button";
import { kstParts } from "@/lib/date";
import type { MoodDiary } from "@/types/mood";

interface MonthGroup {
  key: string;
  year: number;
  month: number;
  items: MoodDiary[];
}

function groupByMonth(diaries: MoodDiary[]): MonthGroup[] {
  const groups: MonthGroup[] = [];
  for (const d of diaries) {
    const { year, month } = kstParts(d.createdAt);
    const key = `${year}-${month}`;
    const last = groups[groups.length - 1];
    if (last && last.key === key) last.items.push(d);
    else groups.push({ key, year, month, items: [d] });
  }
  return groups;
}

export default function DiaryList({ diaries }: { diaries: MoodDiary[] }) {
  if (diaries.length === 0) {
    return (
      <div className="rounded-[10px] border border-dashed border-ink/25 px-6 py-10">
        <p className="font-serif text-lg leading-8 text-ink-soft">
          아직 기록이 없어요. 오늘 하루를 한 줄로 적는 것부터 시작해 보세요.
        </p>
        <div className="mt-5">
          <ButtonLink href="/write" variant="secondary">
            첫 일기 쓰기
          </ButtonLink>
        </div>
      </div>
    );
  }

  const groups = groupByMonth(diaries);
  const latestYear = groups[0].year;
  return (
    <div className="flex flex-col gap-8">
      {groups.map((g) => (
        <section key={g.key} aria-label={`${g.year}년 ${g.month}월`}>
          <h3 className="mb-1 pl-[5.75rem] text-sm font-medium text-ink-soft sm:pl-[7.5rem]">
            {g.year !== latestYear ? `${g.year}년 ` : ""}
            {g.month}월
          </h3>
          <ul>
            {g.items.map((d) => (
              <li key={d.id}>
                <DiaryCard diary={d} />
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
