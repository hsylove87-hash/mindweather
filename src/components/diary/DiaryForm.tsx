"use client";

import Card from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { BodyField, CharCounter, TitleField } from "@/components/diary/DiaryFields";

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
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (canSubmit) onSubmit();
      }}
    >
      <Card className="flex flex-col gap-8">
        <TitleField
          value={title}
          onChange={onTitleChange}
          max={TITLE_MAX}
          label="제목"
          placeholder="오늘을 한 줄로 표현한다면?"
        />
        <BodyField
          value={content}
          onChange={onContentChange}
          max={CONTENT_MAX}
          label="오늘의 이야기"
          placeholder="오늘 있었던 일과 느낀 마음을 편하게 적어 주세요."
        />
        <CharCounter length={content.length} max={CONTENT_MAX} />
      </Card>

      <div className="mt-6 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-ink-soft">
          {canSubmit
            ? "다 쓰셨다면 AI가 오늘의 마음을 읽어 드려요."
            : `제목과 ${CONTENT_MIN}자 이상의 내용을 입력하면 분석할 수 있어요.`}
        </p>
        <Button type="submit" disabled={!canSubmit} className="sm:min-w-48">
          AI 감정 분석하기
        </Button>
      </div>
    </form>
  );
}
