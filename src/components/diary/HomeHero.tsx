import Link from "next/link";
import TodayDate from "@/components/diary/TodayDate";

export default function HomeHero() {
  return (
    <section className="lg:sticky lg:top-12 lg:self-start">
      <p className="font-serif text-xl font-bold">오늘의 마음</p>
      <TodayDate className="mt-10 text-sm text-ink-soft" />
      <h1 className="mt-3 font-serif text-4xl leading-[1.35] text-balance sm:text-5xl">
        오늘 당신의 마음은 어땠나요?
      </h1>

      <Link
        href="/write"
        className="group mt-10 block rounded-[10px] bg-paper p-5 ring-1 ring-line transition-shadow hover:ring-ink/40 sm:p-6"
      >
        <span className="block font-serif text-lg leading-8 text-ink-soft">
          오늘 있었던 일을 편하게 적어 보세요. 쓰고 나면 AI가 마음의 날씨를 읽어 드려요.
        </span>
        <span className="mt-6 flex justify-end border-t border-line pt-4">
          <span className="inline-flex min-h-12 items-center rounded-xl bg-ink px-6 font-medium text-white transition-colors group-hover:bg-ink/85">
            일기 작성하기
          </span>
        </span>
      </Link>
    </section>
  );
}
