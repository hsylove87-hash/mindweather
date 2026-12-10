import type { ChangeEvent } from "react";

interface FieldProps {
  value: string;
  onChange: (v: string) => void;
  max: number;
  label: string;
  placeholder?: string;
}

/** 제목: 밑줄만 있는 한 줄 입력. 일기장 맨 윗줄처럼 보이게 한다. */
export function TitleField({ value, onChange, max, label, placeholder }: FieldProps) {
  return (
    <div>
      <label htmlFor="diary-title" className="sr-only">
        {label}
      </label>
      <input
        id="diary-title"
        value={value}
        maxLength={max}
        placeholder={placeholder}
        onChange={(e: ChangeEvent<HTMLInputElement>) => onChange(e.target.value)}
        className="w-full border-0 border-b border-ink/30 bg-transparent pb-3 font-serif text-2xl text-ink placeholder:text-ink-soft/60 focus:border-ink"
      />
    </div>
  );
}

/** 본문: 줄 노트. 줄 간격과 글줄 높이가 같아 글씨가 줄 위에 앉는다. */
export function BodyField({
  value,
  onChange,
  max,
  label,
  placeholder,
  rows = 10,
}: FieldProps & { rows?: number }) {
  return (
    <div>
      <label htmlFor="diary-content" className="sr-only">
        {label}
      </label>
      <textarea
        id="diary-content"
        value={value}
        maxLength={max}
        rows={rows}
        placeholder={placeholder}
        onChange={(e: ChangeEvent<HTMLTextAreaElement>) => onChange(e.target.value)}
        className="ruled block w-full resize-none border-0 bg-transparent p-0 font-serif text-lg text-ink placeholder:text-ink-soft/60"
      />
    </div>
  );
}

export function CharCounter({ length, max }: { length: number; max: number }) {
  return (
    <div className="flex items-center gap-3" aria-live="polite">
      <div className="h-1 w-24 overflow-hidden rounded-full bg-line" aria-hidden>
        <div
          className="h-full rounded-full bg-ink-soft transition-[width]"
          style={{ width: `${Math.min(100, (length / max) * 100)}%` }}
        />
      </div>
      <span className="text-sm text-ink-soft">
        {length} / {max}자
      </span>
    </div>
  );
}
