import { fail, ok, readJson } from "@/lib/api-response";
import { enforceRateLimit } from "@/lib/rate-limit";
import { diaryService } from "@/services/diary-service";

export async function GET() {
  try {
    return ok(await diaryService.list());
  } catch (e) {
    return fail(e);
  }
}

export async function POST(request: Request) {
  try {
    enforceRateLimit(request, "write", 60, 60_000);
    return ok(await diaryService.create(await readJson(request)), 201);
  } catch (e) {
    return fail(e);
  }
}
