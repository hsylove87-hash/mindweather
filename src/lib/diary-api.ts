import type { CreateDiaryInput, MoodAnalysis, MoodDiary, UpdateDiaryInput } from "@/types/mood";

export class ApiError extends Error {
  readonly details: string[];
  constructor(message: string, details: string[] = []) {
    super(message);
    this.details = details;
  }
}

async function request<T>(url: string, init?: RequestInit): Promise<T> {
  let res: Response;
  try {
    res = await fetch(url, {
      ...init,
      headers: { "Content-Type": "application/json" },
    });
  } catch {
    throw new ApiError("네트워크 오류가 발생했습니다. 잠시 후 다시 시도해 주세요.");
  }
  const json = await res.json().catch(() => null);
  if (!res.ok) {
    throw new ApiError(
      json?.error?.message ?? "요청을 처리하지 못했습니다.",
      json?.error?.details ?? [],
    );
  }
  return json.data as T;
}

/** 브라우저에서 사용하는 일기 API 클라이언트 */
export const diaryApi = {
  analyze: (input: { title: string; content: string }) =>
    request<MoodAnalysis>("/api/analyze", { method: "POST", body: JSON.stringify(input) }),
  create: (input: CreateDiaryInput) =>
    request<MoodDiary>("/api/diaries", { method: "POST", body: JSON.stringify(input) }),
  update: (id: string, input: UpdateDiaryInput) =>
    request<MoodDiary>(`/api/diaries/${id}`, { method: "PATCH", body: JSON.stringify(input) }),
  remove: (id: string) => request<{ deleted: true }>(`/api/diaries/${id}`, { method: "DELETE" }),
};
