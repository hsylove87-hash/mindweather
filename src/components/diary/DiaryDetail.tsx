"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import PageContainer from "@/components/layout/PageContainer";
import Card from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import EmotionBadge from "@/components/diary/EmotionBadge";
import { CONTENT_MAX, CONTENT_MIN, TITLE_MAX } from "@/components/diary/DiaryForm";
import { ApiError, diaryApi } from "@/lib/diary-api";
import { formatFullDate } from "@/lib/date";
import { EMOTION_THEMES } from "@/lib/emotion-theme";
import type { MoodDiary } from "@/types/mood";

const FIELD =
  "w-full rounded-2xl border-0 bg-orange-50/70 px-4 py-3 text-base text-stone-800 ring-1 ring-stone-200 focus:ring-2 focus:ring-rose-300 focus:outline-none";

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
    <div className={`min-h-screen transition-colors duration-700 ${theme.page}`}>
      <PageContainer>
        <header className="mb-6 flex items-center justify-between">
          <Link href="/" className="text-sm text-stone-500 hover:text-stone-700">
            ← 목록으로
          </Link>
          <time className="text-sm text-stone-500">{formatFullDate(diary.createdAt)}</time>
        </header>

        <div className="animate-fade-up flex flex-col gap-4">
          <div className={`rounded-3xl ${theme.card} px-6 py-8 text-center shadow-sm`}>
            <div className="text-5xl" aria-hidden>
              {theme.emoji}
            </div>
            <div className="mt-3">
              <EmotionBadge emotion={analysis.emotion} size="lg" />
            </div>
            <ul className="mt-4 flex flex-wrap justify-center gap-2">
              {analysis.keywords.map((k) => (
                <li key={k} className="rounded-full bg-white/70 px-4 py-1.5 text-sm text-stone-600">
                  #{k}
                </li>
              ))}
            </ul>
            {analysis.description && (
              <p className="mt-4 text-sm leading-relaxed text-stone-600">{analysis.description}</p>
            )}
          </div>

          <Card>
            {editing ? (
              <div className="flex flex-col gap-4">
                <input
                  value={title}
                  maxLength={TITLE_MAX}
                  onChange={(e) => setTitle(e.target.value)}
                  aria-label="제목"
                  className={FIELD}
                />
                <div>
                  <textarea
                    value={content}
                    maxLength={CONTENT_MAX}
                    onChange={(e) => setContent(e.target.value)}
                    rows={9}
                    aria-label="내용"
                    className={`${FIELD} resize-none leading-relaxed`}
                  />
                  <p className="mt-1 text-right text-sm text-stone-400">
                    {content.length} / {CONTENT_MAX}자
                  </p>
                </div>
              </div>
            ) : (
              <>
                <h1 className="text-xl font-bold text-stone-800">{diary.title}</h1>
                <p className="mt-3 leading-relaxed whitespace-pre-wrap text-stone-600">
                  {diary.content}
                </p>
              </>
            )}
          </Card>

          <Card>
            <p className={`text-sm font-medium ${theme.text}`}>마음을 위한 한마디</p>
            <p className="mt-2 text-lg leading-relaxed text-stone-700">“{analysis.comfort}”</p>
          </Card>

          {error && (
            <p role="alert" className="rounded-2xl bg-rose-100 px-4 py-3 text-sm text-rose-800">
              {error}
            </p>
          )}

          <div className="flex flex-col gap-3 sm:flex-row">
            {editing ? (
              <>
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
                <Button fullWidth disabled={busy || !canSave} onClick={save}>
                  {busy ? "저장 중..." : "수정 저장"}
                </Button>
              </>
            ) : (
              <>
                <Button variant="secondary" fullWidth disabled={busy} onClick={remove}>
                  🗑️ 삭제
                </Button>
                <Button fullWidth disabled={busy} onClick={() => setEditing(true)}>
                  ✏️ 수정하기
                </Button>
              </>
            )}
          </div>
        </div>
      </PageContainer>
    </div>
  );
}
