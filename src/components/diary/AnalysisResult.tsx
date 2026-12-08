import Card from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import EmotionBadge from "@/components/diary/EmotionBadge";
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
    <div className="animate-fade-up flex flex-col gap-4">
      <div
        className={`rounded-3xl ${theme.card} px-6 py-10 text-center shadow-sm transition-colors duration-700`}
      >
        <p className="text-sm text-stone-500">오늘의 대표 감정</p>
        <div className="mt-2 text-6xl" aria-hidden>
          {theme.emoji}
        </div>
        <div className="mt-4">
          <EmotionBadge emotion={analysis.emotion} size="lg" />
        </div>
        <ul className="mt-6 flex flex-wrap justify-center gap-2">
          {analysis.keywords.map((k) => (
            <li
              key={k}
              className="rounded-full bg-white/70 px-4 py-1.5 text-sm font-medium text-stone-600"
            >
              #{k}
            </li>
          ))}
        </ul>
      </div>

      <Card>
        <p className={`text-sm font-medium ${theme.text}`}>마음을 위한 한마디</p>
        <p className="mt-2 text-lg leading-relaxed text-stone-700">“{analysis.comfort}”</p>
        <p className="mt-4 text-sm leading-relaxed text-stone-500">{analysis.description}</p>
        <p className="mt-4 flex items-center gap-2 text-xs text-stone-400">
          <span
            className="inline-block h-3 w-3 rounded-full ring-1 ring-black/10"
            style={{ backgroundColor: theme.hex }}
            aria-hidden
          />
          추천 배경 컬러 {theme.hex}
        </p>
      </Card>

      {error && (
        <p role="alert" className="rounded-2xl bg-rose-100 px-4 py-3 text-sm text-rose-800">
          {error}
        </p>
      )}

      <div className="flex flex-col gap-3 sm:flex-row">
        <Button variant="secondary" fullWidth onClick={onRetry} disabled={saving}>
          🔄 다시 분석하기
        </Button>
        <Button fullWidth onClick={onSave} disabled={saving}>
          {saving ? "저장 중..." : "💾 일기 저장하기"}
        </Button>
      </div>
    </div>
  );
}
