-- 오늘의 마음: diaries 테이블
-- Supabase SQL Editor에서 실행하세요.
--
-- [보안 모델 - 인증 도입 전 테스트 환경]
-- * RLS를 활성화하고 정책을 만들지 않으므로 anon/authenticated 는 접근할 수 없습니다.
-- * 앱 서버(Route Handler)가 service_role 키로만 접근합니다. (service_role 은 RLS 를 우회)
-- * 실제 개인정보 저장 금지. 인증 + 사용자별 RLS 적용 전에는 외부 배포하지 마세요.

create table if not exists public.diaries (
  id                  uuid primary key default gen_random_uuid(),
  title               text not null check (char_length(title) between 1 and 50),
  content             text not null check (char_length(content) between 10 and 1000),
  emotion             text not null check (emotion in ('joy', 'calm', 'sad', 'anxious', 'angry')),
  emotion_keywords    text[] not null default '{}' check (cardinality(emotion_keywords) <= 5),
  comfort_message     text not null check (char_length(comfort_message) <= 300),
  background_color    text not null check (background_color ~ '^#[0-9a-fA-F]{6}$'),
  emotion_description text not null default '' check (char_length(emotion_description) <= 500),
  created_at          timestamptz not null default now()
);

create index if not exists diaries_created_at_idx on public.diaries (created_at desc);

alter table public.diaries enable row level security;
alter table public.diaries force row level security;

revoke all on public.diaries from anon, authenticated;
grant all on public.diaries to service_role;
-- 정책(policy)을 의도적으로 만들지 않음 = 공개 접근 전면 차단
