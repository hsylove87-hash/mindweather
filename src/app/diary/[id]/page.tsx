import { Suspense } from "react";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import DiaryDetail from "@/components/diary/DiaryDetail";
import Spinner from "@/components/ui/Spinner";
import { AppError } from "@/lib/errors";
import { diaryService } from "@/services/diary-service";

export const metadata = { title: "일기 | 오늘의 마음" };

async function DiaryLoader({ params }: { params: Promise<{ id: string }> }) {
  await connection();
  const { id } = await params;
  let diary;
  try {
    diary = await diaryService.get(id);
  } catch (e) {
    if (e instanceof AppError && (e.code === "NOT_FOUND" || e.code === "VALIDATION")) notFound();
    throw e;
  }
  return <DiaryDetail diary={diary} />;
}

export default function DiaryPage({ params }: PageProps<"/diary/[id]">) {
  return (
    <Suspense fallback={<Spinner label="일기를 불러오는 중..." />}>
      <DiaryLoader params={params} />
    </Suspense>
  );
}
