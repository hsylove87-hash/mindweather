import { AppError } from "@/lib/errors";

function required(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new AppError(
      "CONFIG",
      `환경변수 ${name} 가 설정되지 않았습니다. .env.local 을 확인하세요.`,
    );
  }
  return value;
}

export const env = {
  supabaseUrl: () => required("SUPABASE_URL"),
  // 서버 전용 키. NEXT_PUBLIC_ 접두사를 절대 붙이지 말 것.
  supabaseServiceRoleKey: () => required("SUPABASE_SERVICE_ROLE_KEY"),
  geminiApiKey: () => required("GEMINI_API_KEY"),
  geminiModel: () => process.env.GEMINI_MODEL ?? "gemini-2.5-flash",
};
