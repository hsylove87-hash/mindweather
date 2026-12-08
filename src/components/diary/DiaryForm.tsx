"use client";

import Card from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";

export const TITLE_MAX = 50;
export const CONTENT_MAX = 1000;
export const CONTENT_MIN = 10;

interface DiaryFormProps {
  title: string;
  content: string;
  onTitleChange: (v: string) => void;
  onContentChange: (v: string) => void;
  onSubmit: () => void;
}

export default function DiaryForm({
  title,
  content,
  onTitleChange,
  onContentChange,
  onSubmit,
}: DiaryFormProps) {
  const canSubmit = title.trim().length > 0 && content.trim().length >= CONTENT_MIN;

  return (
    <Card className="animate-fade-up">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (canSubmit) onSubmit();
        }}
        className="flex flex-col gap-5"
      >
        <div>
          <label htmlFor="title" className="mb-2 block text-sm font-medium text-stone-600">
            제목
          </label>
          <input
            id="title"
            value={title}
            maxLength={TITLE_MAX}
            onChange={(e) => onTitleChange(e.target.value)}
            placeholder="오늘을 한 줄로 표현한다면?"
            className="w-full rounded-2xl border-0 bg-orange-50/70 px-4 py-3 text-base text-stone-800 ring-1 ring-stone-200 placeholder:text-stone-400 focus:ring-2 focus:ring-rose-300 focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="content" className="mb-2 block text-sm font-medium text-stone-600">
            오늘의 이야기
          </label>
          <textarea
            id="content"
            value={content}
            maxLength={CONTENT_MAX}
            onChange={(e) => onContentChange(e.target.value)}
            rows={9}
            placeholder="오늘 있었던 일과 느낀 마음을 편하게 적어 주세요."
            className="w-full resize-none rounded-2xl border-0 bg-orange-50/70 px-4 py-3 text-base leading-relaxed text-stone-800 ring-1 ring-stone-200 placeholder:text-stone-400 focus:ring-2 focus:ring-rose-300 focus:outline-none"
          />
          <p className="mt-2 text-right text-sm text-stone-400" aria-live="polite">
            {content.length} / {CONTENT_MAX}자
          </p>
        </div>

        <Button type="submit" fullWidth disabled={!canSubmit}>
          ✨ AI 감정 분석하기
        </Button>
        {!canSubmit && (
          <p className="-mt-2 text-center text-xs text-stone-400">
            제목과 {CONTENT_MIN}자 이상의 내용을 입력해 주세요.
          </p>
        )}
      </form>
    </Card>
  );
}
