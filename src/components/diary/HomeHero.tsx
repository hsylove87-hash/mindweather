import { ButtonLink } from "@/components/ui/Button";
import TodayDate from "@/components/diary/TodayDate";

export default function HomeHero() {
  return (
    <section className="animate-fade-up text-center">
      <TodayDate className="text-sm text-stone-400" />
      <h1 className="mt-3 text-3xl font-bold text-stone-800 sm:text-4xl">오늘의 마음</h1>
      <p className="mt-4 text-lg text-stone-600">오늘 당신의 마음은 어땠나요?</p>
      <div className="mt-6 flex justify-center">
        <ButtonLink href="/write">✏️ 일기 작성하기</ButtonLink>
      </div>
    </section>
  );
}
