import { fail, ok, readJson } from "@/lib/api-response";
import { enforceRateLimit } from "@/lib/rate-limit";
import { diaryService } from "@/services/diary-service";

type Ctx = { params: Promise<{ id: string }> };

export async function GET(_req: Request, { params }: Ctx) {
  try {
    return ok(await diaryService.get((await params).id));
  } catch (e) {
    return fail(e);
  }
}

export async function PATCH(request: Request, { params }: Ctx) {
  try {
    enforceRateLimit(request, "write", 60, 60_000);
    return ok(await diaryService.update((await params).id, await readJson(request)));
  } catch (e) {
    return fail(e);
  }
}

export async function DELETE(request: Request, { params }: Ctx) {
  try {
    enforceRateLimit(request, "write", 60, 60_000);
    await diaryService.remove((await params).id);
    return ok({ deleted: true });
  } catch (e) {
    return fail(e);
  }
}
