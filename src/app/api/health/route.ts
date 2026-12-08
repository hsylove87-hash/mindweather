import { NextResponse } from "next/server";

export function GET() {
  return NextResponse.json({
    status: "ok",
    env: {
      supabase: Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY),
      gemini: Boolean(process.env.GEMINI_API_KEY),
    },
  });
}
