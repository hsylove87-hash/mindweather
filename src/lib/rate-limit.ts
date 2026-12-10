import "server-only";
import { AppError } from "@/lib/errors";

interface Bucket {
  count: number;
  resetAt: number;
}

const buckets = new Map<string, Bucket>();

function clientKey(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  return forwarded || request.headers.get("x-real-ip") || "local";
}

/**
 * 고정 윈도우 방식의 간단한 호출 제한. 메모리 기반이라 서버 인스턴스별로 동작한다.
 * 다중 인스턴스 배포 시에는 Redis 등 외부 저장소로 교체해야 한다.
 */
export function enforceRateLimit(request: Request, name: string, limit: number, windowMs: number) {
  const now = Date.now();
  const key = `${name}:${clientKey(request)}`;
  const bucket = buckets.get(key);

  if (!bucket || bucket.resetAt <= now) {
    if (buckets.size > 1000) {
      for (const [k, b] of buckets) if (b.resetAt <= now) buckets.delete(k);
    }
    buckets.set(key, { count: 1, resetAt: now + windowMs });
    return;
  }
  if (bucket.count >= limit) {
    const wait = Math.ceil((bucket.resetAt - now) / 1000);
    throw new AppError("RATE_LIMIT", `요청이 너무 많습니다. ${wait}초 후 다시 시도해 주세요.`);
  }
  bucket.count += 1;
}
