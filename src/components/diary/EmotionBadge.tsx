import { EMOTION_THEMES, type EmotionType } from "@/lib/emotion-theme";

interface EmotionBadgeProps {
  emotion: EmotionType;
  size?: "sm" | "lg";
}

export default function EmotionBadge({ emotion, size = "sm" }: EmotionBadgeProps) {
  const theme = EMOTION_THEMES[emotion];
  const sizing =
    size === "lg" ? "px-5 py-2 text-xl font-bold" : "px-3 py-1 text-sm font-medium";
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full ${theme.chip} ${sizing}`}>
      <span aria-hidden>{theme.emoji}</span>
      {theme.label}
    </span>
  );
}
