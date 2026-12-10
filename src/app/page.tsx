import { Suspense } from "react";
import HomeHero from "@/components/diary/HomeHero";
import RecentDiaries from "@/components/diary/RecentDiaries";
import PageContainer from "@/components/layout/PageContainer";
import Spinner from "@/components/ui/Spinner";

export default function Home() {
  return (
    <div className="min-h-screen bg-mist">
      <PageContainer>
        <div className="grid gap-14 lg:grid-cols-[minmax(0,25rem)_minmax(0,1fr)] lg:gap-20">
          <HomeHero />
          <Suspense fallback={<Spinner label="일기를 불러오고 있어요" />}>
            <RecentDiaries />
          </Suspense>
        </div>
      </PageContainer>
    </div>
  );
}
