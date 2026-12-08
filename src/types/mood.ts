import type { EmotionType } from "@/lib/emotion-theme";

export interface MoodAnalysis {
  emotion: EmotionType;
  keywords: string[];
  comfort: string;
  description: string;
}

export interface MoodDiary {
  id: string;
  title: string;
  content: string;
  createdAt: string; // ISO
  backgroundColor: string;
  analysis: MoodAnalysis;
}

export interface CreateDiaryInput {
  title: string;
  content: string;
  analysis: MoodAnalysis;
}

export type UpdateDiaryInput = Partial<CreateDiaryInput>;
