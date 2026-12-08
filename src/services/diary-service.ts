import { getSupabase } from "@/lib/supabase/client";
import type { DiaryEntry } from "@/types/diary";

// 테이블 스키마는 supabase/schema.sql 참고
export async function listDiaries(): Promise<DiaryEntry[]> {
  const { data, error } = await getSupabase()
    .from("diaries")
    .select("id, content, analysis, created_at")
    .order("created_at", { ascending: false });
  if (error) throw error;
  return (data ?? []).map((r) => ({
    id: r.id,
    content: r.content,
    analysis: r.analysis,
    createdAt: r.created_at,
  }));
}
