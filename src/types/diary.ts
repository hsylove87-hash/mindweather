export interface EmotionAnalysis {
  emotion: string;
  score: number; // 0~100
  summary: string;
  advice: string;
}

export interface DiaryEntry {
  id: string;
  content: string;
  analysis: EmotionAnalysis | null;
  createdAt: string;
}
