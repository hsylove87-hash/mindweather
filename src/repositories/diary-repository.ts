import "server-only";
import { getSupabaseAdmin } from "@/lib/supabase/server";
import { AppError } from "@/lib/errors";
import type { EmotionType } from "@/lib/emotion-theme";
import type { MoodDiary } from "@/types/mood";

const TABLE = "diaries";
const COLUMNS =
  "id, title, content, emotion, emotion_keywords, comfort_message, background_color, emotion_description, created_at";

interface DiaryRow {
  id: string;
  title: string;
  content: string;
  emotion: EmotionType;
  emotion_keywords: string[];
  comfort_message: string;
  background_color: string;
  emotion_description: string;
  created_at: string;
}

export interface DiaryInsert {
  title: string;
  content: string;
  emotion: EmotionType;
  emotion_keywords: string[];
  comfort_message: string;
  background_color: string;
  emotion_description: string;
}

function toDiary(row: DiaryRow): MoodDiary {
  return {
    id: row.id,
    title: row.title,
    content: row.content,
    createdAt: row.created_at,
    backgroundColor: row.background_color,
    analysis: {
      emotion: row.emotion,
      keywords: row.emotion_keywords,
      comfort: row.comfort_message,
      description: row.emotion_description,
    },
  };
}

function dbError(action: string, error: { message: string; code?: string }): never {
  console.error(`[diary-repository] ${action} failed`, error);
  throw new AppError("DB_ERROR", `일기를 ${action}하는 중 오류가 발생했습니다.`);
}

export const diaryRepository = {
  async create(input: DiaryInsert): Promise<MoodDiary> {
    const { data, error } = await getSupabaseAdmin()
      .from(TABLE)
      .insert(input)
      .select(COLUMNS)
      .single<DiaryRow>();
    if (error) dbError("저장", error);
    return toDiary(data);
  },

  async list(limit = 50): Promise<MoodDiary[]> {
    const { data, error } = await getSupabaseAdmin()
      .from(TABLE)
      .select(COLUMNS)
      .order("created_at", { ascending: false })
      .limit(limit)
      .returns<DiaryRow[]>();
    if (error) dbError("조회", error);
    return data.map(toDiary);
  },

  async findById(id: string): Promise<MoodDiary | null> {
    const { data, error } = await getSupabaseAdmin()
      .from(TABLE)
      .select(COLUMNS)
      .eq("id", id)
      .maybeSingle<DiaryRow>();
    if (error) dbError("조회", error);
    return data ? toDiary(data) : null;
  },

  async update(id: string, patch: Partial<DiaryInsert>): Promise<MoodDiary | null> {
    const { data, error } = await getSupabaseAdmin()
      .from(TABLE)
      .update(patch)
      .eq("id", id)
      .select(COLUMNS)
      .maybeSingle<DiaryRow>();
    if (error) dbError("수정", error);
    return data ? toDiary(data) : null;
  },

  async remove(id: string): Promise<boolean> {
    const { data, error } = await getSupabaseAdmin()
      .from(TABLE)
      .delete()
      .eq("id", id)
      .select("id")
      .maybeSingle();
    if (error) dbError("삭제", error);
    return data !== null;
  },
};
