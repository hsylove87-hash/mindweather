import "server-only";
import { EMOTION_THEMES } from "@/lib/emotion-theme";
import { AppError } from "@/lib/errors";
import { parseCreate, parseId, parseUpdate } from "@/lib/validation/diary";
import { diaryRepository, type DiaryInsert } from "@/repositories/diary-repository";
import type { MoodAnalysis, MoodDiary } from "@/types/mood";

function analysisColumns(a: MoodAnalysis): Partial<DiaryInsert> {
  return {
    emotion: a.emotion,
    emotion_keywords: a.keywords,
    comfort_message: a.comfort,
    emotion_description: a.description,
    // 배경색은 클라이언트 입력을 믿지 않고 감정 테마에서 서버가 결정
    background_color: EMOTION_THEMES[a.emotion].hex,
  };
}

function notFound(): never {
  throw new AppError("NOT_FOUND", "일기를 찾을 수 없습니다.");
}

export const diaryService = {
  async create(body: unknown): Promise<MoodDiary> {
    const input = parseCreate(body);
    return diaryRepository.create({
      title: input.title,
      content: input.content,
      ...analysisColumns(input.analysis),
    } as DiaryInsert);
  },

  list(): Promise<MoodDiary[]> {
    return diaryRepository.list();
  },

  async get(id: string): Promise<MoodDiary> {
    return (await diaryRepository.findById(parseId(id))) ?? notFound();
  },

  async update(id: string, body: unknown): Promise<MoodDiary> {
    const safeId = parseId(id);
    const input = parseUpdate(body);
    const patch: Partial<DiaryInsert> = {};
    if (input.title !== undefined) patch.title = input.title;
    if (input.content !== undefined) patch.content = input.content;
    if (input.analysis) Object.assign(patch, analysisColumns(input.analysis));
    return (await diaryRepository.update(safeId, patch)) ?? notFound();
  },

  async remove(id: string): Promise<void> {
    if (!(await diaryRepository.remove(parseId(id)))) notFound();
  },
};
