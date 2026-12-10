"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import PageContainer from "@/components/layout/PageContainer";
import PageHeader from "@/components/layout/PageHeader";
import Alert from "@/components/ui/Alert";
import Spinner from "@/components/ui/Spinner";
import DiaryForm from "@/components/diary/DiaryForm";
import AnalysisResult from "@/components/diary/AnalysisResult";
import TodayDate from "@/components/diary/TodayDate";
import { skyStyle } from "@/lib/emotion-theme";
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

  const showResult = step === "result" && analysis;

  return (
    <div
      className="min-h-screen transition-colors duration-700"
      style={{ ...skyStyle(showResult ? analysis.emotion : undefined), color: "var(--ink)" }}
    >
      <PageContainer>
        <PageHeader backHref="/" backLabel="돌아가기">
          <TodayDate className="text-sm text-ink-soft" />
        </PageHeader>

        {step === "writing" && (
          <div className="mx-auto max-w-2xl">
            <h1 className="mb-8 font-serif text-3xl leading-snug sm:text-4xl">
              오늘의 이야기를 들려주세요
            </h1>
            {saveError && (
              <div className="mb-6">
                <Alert>{saveError}</Alert>
              </div>
            )}
            <DiaryForm
              title={title}
              content={content}
              onTitleChange={setTitle}
              onContentChange={setContent}
              onSubmit={() => runAnalysis(0)}
            />
          </div>
        )}

        {step === "analyzing" && (
          <div className="mx-auto max-w-2xl py-16">
            <Spinner label="당신의 마음을 읽고 있어요" />
            <p className="text-center text-sm text-ink-soft">잠시만 기다려 주세요.</p>
          </div>
        )}

        {showResult && (
          <>
            <h1 className="sr-only">마음 분석 결과</h1>
            <AnalysisResult
              analysis={analysis}
              onRetry={() => runAnalysis(attempt + 1)}
              onSave={handleSave}
              saving={saving}
              error={saveError}
            />
          </>
        )}
      </PageContainer>
    </div>
  );
}
