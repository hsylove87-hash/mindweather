import { fail, ok, readJson } from "@/lib/api-response";
import { parseAnalyzeRequest } from "@/lib/validation/diary";
import { enforceRateLimit } from "@/lib/rate-limit";
import { emotionService } from "@/services/emotion-service";

export async function POST(request: Request) {
  try {
    enforceRateLimit(request, "analyze", 10, 60_000);
    const { title, content } = parseAnalyzeRequest(await readJson(request));
    return ok(await emotionService.analyze(title, content));
  } catch (e) {
    return fail(e);
  }
}
