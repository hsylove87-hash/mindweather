import type { MoodDiary } from "@/types/mood";

export const DUMMY_DIARIES: MoodDiary[] = [
  {
    id: "1",
    title: "오랜만에 걸은 퇴근길",
    content: "노을이 예뻐서 한참을 바라봤다. 이어폰 없이 걸으니 마음이 한결 가벼워졌다.",
    date: "2026-12-07",
    analysis: {
      emotion: "calm",
      keywords: ["여유", "노을", "산책"],
      comfort: "작은 순간에 머무는 당신의 마음이 참 따뜻해요.",
    },
  },
  {
    id: "2",
    title: "발표를 무사히 마쳤어요",
    content: "떨렸지만 준비한 만큼 해냈다. 팀원들이 박수를 쳐줘서 너무 기뻤다.",
    date: "2026-12-05",
    analysis: {
      emotion: "joy",
      keywords: ["성취", "뿌듯함", "응원"],
      comfort: "스스로를 충분히 칭찬해 주세요. 오늘은 당신의 날이에요.",
    },
  },
  {
    id: "3",
    title: "비가 와서 그런지",
    content: "이유 없이 마음이 가라앉는 하루였다. 괜히 옛 생각이 많이 났다.",
    date: "2026-12-02",
    analysis: {
      emotion: "sad",
      keywords: ["그리움", "쓸쓸함", "회상"],
      comfort: "가라앉는 날도 있어요. 오늘은 따뜻한 차 한 잔으로 쉬어가요.",
    },
  },
];
