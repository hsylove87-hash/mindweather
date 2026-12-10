import Alert from "@/components/ui/Alert";
import Card from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import WeatherGlyph from "@/components/diary/WeatherGlyph";
import { EMOTION_THEMES } from "@/lib/emotion-theme";
import type { MoodAnalysis } from "@/types/mood";

interface AnalysisResultProps {
  analysis: MoodAnalysis;
  onRetry: () => void;
  onSave: () => void;
  saving?: boolean;
  error?: string | null;
}

export default function AnalysisResult({
  analysis,
  onRetry,
  onSave,
  saving = false,
  error,
}: AnalysisResultProps) {
  const theme = EMOTION_THEMES[analysis.emotion];

  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:items-start lg:gap-16">
      {/* 하늘: 페이지 배경이 감정 색으로 바뀐 위에 감정을 크게 놓는다 */}
      <div className="animate-sky-open" style={{ color: theme.tone }}>
        <WeatherGlyph emotion={analysis.emotion} className="h-28 w-28 sm:h-36 sm:w-36" />
        <h2 className="mt-6 font-serif text-6xl leading-none sm:text-7xl">{theme.label}</h2>
        <p className="mt-4 font-serif text-xl sm:text-2xl">{theme.tagline}</p>
        <ul className="mt-8 flex flex-wrap gap-2">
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
        <p className="mt-6 flex items-center gap-2 text-xs opacity-80">
          <span
            className="inline-block h-3.5 w-3.5 rounded-full ring-1 ring-black/15"
            style={{ backgroundColor: theme.hex }}
            aria-hidden
          />
          추천 배경 컬러 {theme.hex}
        </p>
      </div>

      <div className="flex flex-col gap-6">
        <Card className="p-7 sm:p-10">
          <h3 className="sr-only">마음을 위한 한마디</h3>
          <p className="font-serif text-2xl leading-[1.9] text-ink sm:text-[1.65rem]">
            {analysis.comfort}
          </p>
          {analysis.description && (
            <p className="mt-8 border-t border-line pt-6 text-sm leading-7 text-ink-soft">
              {analysis.description}
            </p>
          )}
        </Card>

        {error && <Alert>{error}</Alert>}

        <div className="flex flex-col gap-3 sm:flex-row-reverse">
          <Button fullWidth onClick={onSave} disabled={saving}>
            {saving ? "저장 중..." : "일기 저장하기"}
          </Button>
          <Button variant="secondary" fullWidth onClick={onRetry} disabled={saving}>
            다시 분석하기
          </Button>
        </div>
      </div>
    </div>
  );
}
