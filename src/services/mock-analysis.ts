import type { EmotionType } from "@/lib/emotion-theme";
import type { MoodAnalysis } from "@/types/mood";

interface Preset {
  triggers: string[];
  keywords: string[];
  comforts: string[];
}

const PRESETS: Record<EmotionType, Preset> = {
  joy: {
    triggers: ["기쁘", "행복", "좋았", "신나", "웃", "즐거"],
    keywords: ["행복", "설렘", "감사"],
    comforts: [
      "오늘의 기쁨을 충분히 누리세요. 그 마음이 내일의 힘이 될 거예요.",
      "환하게 웃은 하루였네요. 이 순간을 오래 기억해 주세요.",
    ],
  },
  calm: {
    triggers: ["평온", "차분", "편안", "여유", "산책", "쉬"],
    keywords: ["평온", "여유", "안정"],
    comforts: [
      "고요한 마음은 그 자체로 선물이에요. 천천히 숨 쉬어 보세요.",
      "서두르지 않아도 괜찮아요. 지금의 편안함을 그대로 느껴 보세요.",
    ],
  },
  sad: {
    triggers: ["슬프", "우울", "외롭", "눈물", "그립", "힘들"],
    keywords: ["쓸쓸함", "그리움", "지침"],
    comforts: [
      "그럴 수 있어요. 오늘은 스스로에게 조금 더 다정해져도 괜찮아요.",
      "혼자 견디지 않아도 돼요. 당신의 마음을 내가 들어주고 있어요.",
    ],
  },
  anxious: {
    triggers: ["불안", "걱정", "초조", "긴장", "떨리", "두렵"],
    keywords: ["긴장", "걱정", "막막함"],
    comforts: [
      "걱정의 대부분은 일어나지 않아요. 한 걸음씩만 가 봐요.",
      "불안한 만큼 잘 해내고 싶었던 거예요. 깊게 숨을 쉬어 보세요.",
    ],
  },
  angry: {
    triggers: ["화나", "짜증", "분노", "억울", "싫"],
    keywords: ["답답함", "억울함", "분노"],
    comforts: [
      "화가 날 만한 일이었어요. 감정을 인정하는 것부터 시작해요.",
      "잠시 멈추고 마음을 식혀 보세요. 당신의 잘못이 아니에요.",
    ],
  },
};

const DESCRIPTIONS: Record<EmotionType, string> = {
  joy: "밝고 들뜬 기운이 느껴지는 하루예요. 좋은 일이 마음을 환하게 채우고 있어요.",
  calm: "잔잔하고 안정된 마음 상태예요. 서두르지 않고 지금을 충분히 느끼고 있어요.",
  sad: "마음 한켠이 가라앉아 있는 하루예요. 쓸쓸함과 그리움이 함께 느껴져요.",
  anxious: "걱정과 긴장이 마음을 조이고 있어요. 잘 해내고 싶은 마음이 크기 때문이에요.",
  angry: "답답함과 억울함이 쌓인 하루예요. 감정을 인정하는 것이 첫걸음이에요.",
};

const ORDER: EmotionType[] = ["calm", "joy", "sad", "anxious", "angry"];

function pickEmotion(text: string): EmotionType {
  for (const type of ORDER) {
    if (PRESETS[type].triggers.some((t) => text.includes(t))) return type;
  }
  return "calm";
}

/** 더미 분석기: 실제 AI 연동 전까지 키워드 매칭 + 지연으로 흉내 낸다. attempt는 재분석 시 문구를 바꾸기 위해 사용. */
export async function analyzeDiaryMock(
  text: string,
  attempt = 0,
): Promise<MoodAnalysis> {
  await new Promise((resolve) => setTimeout(resolve, 1800));
  const emotion = pickEmotion(text);
  const preset = PRESETS[emotion];
  return {
    emotion,
    keywords: preset.keywords,
    comfort: preset.comforts[attempt % preset.comforts.length],
    description: DESCRIPTIONS[emotion],
  };
}
