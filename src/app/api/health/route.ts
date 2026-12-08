import { NextResponse } from "next/server";

export function GET() {
  return NextResponse.json({
    status: "ok",
    env: {
      supabase: Boolean(process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY),
      gemini: Boolean(process.env.GEMINI_API_KEY),
    },
  });
}
