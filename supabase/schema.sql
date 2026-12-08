create table if not exists public.diaries (
  id uuid primary key default gen_random_uuid(),
  content text not null,
  analysis jsonb,
  created_at timestamptz not null default now()
);

-- 인증 도입 전 초기 단계: RLS 정책은 인증 단계에서 설계합니다.
