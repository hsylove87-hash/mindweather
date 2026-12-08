import HomeHero from "@/components/diary/HomeHero";
import DiaryList from "@/components/diary/DiaryList";
import PageContainer from "@/components/layout/PageContainer";
import { DUMMY_DIARIES } from "@/data/dummy-diaries";

export default function Home() {
  return (
    <div className="min-h-screen bg-linear-to-b from-orange-50 via-rose-50 to-sky-50">
      <PageContainer>
        <HomeHero />
        <section className="mt-12">
          <h2 className="mb-4 text-lg font-bold text-stone-700">최근 작성한 일기</h2>
          <DiaryList diaries={DUMMY_DIARIES} />
        </section>
      </PageContainer>
    </div>
  );
}
