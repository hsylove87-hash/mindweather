"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import PageContainer from "@/components/layout/PageContainer";
import Card from "@/components/ui/Card";
import Spinner from "@/components/ui/Spinner";
import DiaryForm from "@/components/diary/DiaryForm";
import AnalysisResult from "@/components/diary/AnalysisResult";
import { EMOTION_THEMES } from "@/lib/emotion-theme";
import { ApiError, diaryApi } from "@/lib/diary-api";
import type { MoodAnalysis } from "@/types/mood";

type Step = "writing" | "analyzing" | "result";

export default function DiaryWriter() {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [step, setStep] = useState<Step>("writing");
  const [analysis, setAnalysis] = useState<MoodAnalysis | null>(null);
  const [attempt, setAttempt] = useState(0);
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);

  async function runAnalysis(nextAttempt: number) {
    const previousStep: Step = analysis ? "result" : "writing";
    setStep("analyzing");
    setSaveError(null);
    try {
      const result = await diaryApi.analyze({ title, content });
      setAttempt(nextAttempt);
      setAnalysis(result);
      setStep("result");
    } catch (e) {
      setSaveError(e instanceof ApiError ? e.message : "AI 분석에 실패했습니다.");
      setStep(previousStep);
    }
  }

  async function handleSave() {
    if (!analysis || saving) return;
    setSaving(true);
    setSaveError(null);
    try {
      await diaryApi.create({ title, content, analysis });
      // 라우터가 이전 화면 상태를 유지하므로 다음 작성을 위해 초기화
      setTitle("");
      setContent("");
      setAnalysis(null);
      setAttempt(0);
      setStep("writing");
      setSaving(false);
      router.push("/");
      router.refresh();
    } catch (e) {
      setSaveError(
        e instanceof ApiError ? [e.message, ...e.details].join(" ") : "저장에 실패했습니다.",
      );
      setSaving(false);
    }
  }

  const pageBg =
    step === "result" && analysis
      ? EMOTION_THEMES[analysis.emotion].page
      : "bg-orange-50";

  return (
    <div className={`min-h-screen transition-colors duration-700 ${pageBg}`}>
      <PageContainer>
        <header className="mb-6 flex items-center justify-between">
          <Link href="/" className="text-sm text-stone-500 hover:text-stone-700">
            ← 돌아가기
          </Link>
          <h1 className="text-lg font-bold text-stone-700">
            {step === "result" ? "마음 분석 결과" : "일기 작성"}
          </h1>
          <span className="w-16" aria-hidden />
        </header>

        {step === "writing" && (
          <>
            {saveError && (
              <p role="alert" className="mb-4 rounded-2xl bg-rose-50 px-4 py-3 text-sm text-rose-600">
                {saveError}
              </p>
            )}
            <DiaryForm
              title={title}
              content={content}
              onTitleChange={setTitle}
              onContentChange={setContent}
              onSubmit={() => runAnalysis(0)}
            />
          </>
        )}

        {step === "analyzing" && (
          <Card>
            <Spinner label="당신의 마음을 읽고 있어요..." />
          </Card>
        )}

        {step === "result" && analysis && (
          <AnalysisResult
            analysis={analysis}
            onRetry={() => runAnalysis(attempt + 1)}
            onSave={handleSave}
            saving={saving}
            error={saveError}
          />
        )}
      </PageContainer>
    </div>
  );
}
