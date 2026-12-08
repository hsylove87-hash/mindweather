import type { EmotionType } from "@/lib/emotion-theme";

export interface MoodAnalysis {
  emotion: EmotionType;
  keywords: [string, string, string];
  comfort: string;
}

export interface MoodDiary {
  id: string;
  title: string;
  content: string;
  date: string; // ISO
  analysis: MoodAnalysis;
}
