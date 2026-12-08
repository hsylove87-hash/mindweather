import { GoogleGenAI } from "@google/genai";
import { env } from "@/lib/env";

// 서버(Route Handler / Server Component)에서만 import 할 것
export function getGemini() {
  return new GoogleGenAI({ apiKey: env.geminiApiKey() });
}
