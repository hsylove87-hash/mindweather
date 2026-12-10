"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import PageContainer from "@/components/layout/PageContainer";
import PageHeader from "@/components/layout/PageHeader";
import Alert from "@/components/ui/Alert";
import Card from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import WeatherGlyph from "@/components/diary/WeatherGlyph";
import { BodyField, CharCounter, TitleField } from "@/components/diary/DiaryFields";
import { CONTENT_MAX, CONTENT_MIN, TITLE_MAX } from "@/components/diary/DiaryForm";
import { ApiError, diaryApi } from "@/lib/diary-api";
import { formatFullDate } from "@/lib/date";
import { EMOTION_THEMES, skyStyle } from "@/lib/emotion-theme";
import type { MoodDiary } from "@/types/mood";

export default function DiaryDetail({ diary: initial }: { diary: MoodDiary }) {
  const router = useRouter();
  const [diary, setDiary] = useState(initial);
  const [editing, setEditing] = useState(false);
  const [title, setTitle] = useState(initial.title);
  const [content, setContent] = useState(initial.content);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const { analysis } = diary;
  const theme = EMOTION_THEMES[analysis.emotion];
  const canSave = title.trim().length > 0 && content.trim().length >= CONTENT_MIN;

  async function run(action: () => Promise<void>) {
    setBusy(true);
    setError(null);
    try {
      await action();
    } catch (e) {
      setError(e instanceof ApiError ? [e.message, ...e.details].join(" ") : "오류가 발생했습니다.");
    } finally {
      setBusy(false);
    }
  }

  const save = () =>
    run(async () => {
      setDiary(await diaryApi.update(diary.id, { title, content }));
      setEditing(false);
    });

  const remove = () => {
    if (!window.confirm("이 일기를 삭제할까요? 되돌릴 수 없어요.")) return;
    return run(async () => {
      await diaryApi.remove(diary.id);
      router.push("/");
      router.refresh();
    });
  };

  return (
    <div
      className="min-h-screen transition-colors duration-700"
      style={{ ...skyStyle(analysis.emotion), color: "var(--ink)" }}
    >
      <PageContainer>
        <PageHeader backHref="/" backLabel="목록으로">
          <time style={{ color: theme.tone }}>{formatFullDate(diary.createdAt)}</time>
        </PageHeader>

        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] lg:items-start lg:gap-16">
          <div
            className="animate-sky-open lg:sticky lg:top-12"
            style={{ color: theme.tone }}
          >
            <WeatherGlyph emotion={analysis.emotion} className="h-24 w-24 sm:h-32 sm:w-32" />
            <p className="mt-5 font-serif text-5xl leading-none sm:text-6xl">{theme.label}</p>
            <p className="mt-3 font-serif text-lg sm:text-xl">{theme.tagline}</p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {analysis.keywords.map((k) => (
                <li
                  key={k}
                  className="rounded-full px-4 py-1.5 text-sm font-medium ring-1"
                  style={{ ["--tw-ring-color" as string]: `${theme.tone}55` }}
                >
                  #{k}
                </li>
              ))}
            </ul>
            {analysis.description && (
              <p className="mt-6 max-w-sm text-sm leading-7 opacity-90">{analysis.description}</p>
            )}
          </div>

          <div className="flex flex-col gap-6">
            <Card className="p-7 sm:p-10">
              {editing ? (
                <div className="flex flex-col gap-8">
                  <TitleField value={title} onChange={setTitle} max={TITLE_MAX} label="제목" />
                  <BodyField
                    value={content}
                    onChange={setContent}
                    max={CONTENT_MAX}
                    label="내용"
                    rows={10}
                  />
                  <CharCounter length={content.length} max={CONTENT_MAX} />
                </div>
              ) : (
                <>
                  <h1 className="font-serif text-3xl leading-snug">{diary.title}</h1>
                  <p className="ruled mt-8 font-serif text-lg whitespace-pre-wrap">
                    {diary.content}
                  </p>
                </>
              )}
            </Card>

            <Card className="p-7 sm:p-10">
              <h2 className="sr-only">마음을 위한 한마디</h2>
              <p className="font-serif text-xl leading-[1.9] sm:text-2xl sm:leading-[1.9]">
                {analysis.comfort}
              </p>
            </Card>

            {error && <Alert>{error}</Alert>}

            <div className="flex flex-col gap-3 sm:flex-row-reverse">
              {editing ? (
                <>
                  <Button fullWidth disabled={busy || !canSave} onClick={save}>
                    {busy ? "저장 중..." : "수정 저장"}
                  </Button>
                  <Button
                    variant="secondary"
                    fullWidth
                    disabled={busy}
                    onClick={() => {
                      setEditing(false);
                      setTitle(diary.title);
                      setContent(diary.content);
                      setError(null);
                    }}
                  >
                    취소
                  </Button>
                </>
              ) : (
                <>
                  <Button fullWidth disabled={busy} onClick={() => setEditing(true)}>
                    수정하기
                  </Button>
                  <Button variant="secondary" fullWidth disabled={busy} onClick={remove}>
                    삭제하기
                  </Button>
                </>
              )}
            </div>
          </div>
        </div>
      </PageContainer>
    </div>
  );
}
