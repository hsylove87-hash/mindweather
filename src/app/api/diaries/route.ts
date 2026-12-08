import { fail, ok, readJson } from "@/lib/api-response";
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
    return ok(await diaryService.create(await readJson(request)), 201);
  } catch (e) {
    return fail(e);
  }
}
