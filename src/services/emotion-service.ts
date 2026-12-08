import { getGemini } from "@/lib/gemini/client";
import { env } from "@/lib/env";
import type { EmotionAnalysis } from "@/types/diary";

export async function analyzeEmotion(content: string): Promise<EmotionAnalysis> {
  const response = await getGemini().models.generateContent({
    model: env.geminiModel(),
    contents: `다음 일기를 읽고 JSON으로만 답하세요. 키: emotion(대표 감정 한 단어), score(0~100 긍정도), summary(한 줄 요약), advice(따뜻한 조언 한두 문장).\n\n일기:\n${content}`,
    config: { responseMimeType: "application/json" },
  });
  return JSON.parse(response.text ?? "{}") as EmotionAnalysis;
}
