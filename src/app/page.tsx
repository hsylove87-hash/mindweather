import { Suspense } from "react";
import HomeHero from "@/components/diary/HomeHero";
import RecentDiaries from "@/components/diary/RecentDiaries";
import PageContainer from "@/components/layout/PageContainer";
import Spinner from "@/components/ui/Spinner";

export default function Home() {
  return (
    <div className="min-h-screen bg-linear-to-b from-orange-50 via-rose-50 to-sky-50">
      <PageContainer>
        <HomeHero />
        <section className="mt-12">
          <h2 className="mb-4 text-lg font-bold text-stone-700">최근 작성한 일기</h2>
          <Suspense fallback={<Spinner label="일기를 불러오는 중..." />}>
            <RecentDiaries />
          </Suspense>
        </section>
      </PageContainer>
    </div>
  );
}
