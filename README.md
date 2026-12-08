# 오늘의 마음

AI 감정 분석 일기 웹앱. Next.js(App Router) · TypeScript · Tailwind CSS · Supabase · Google Gemini.

## 폴더 구조

```
src/
  app/            라우팅 (페이지, api/ Route Handler)
  components/     UI 컴포넌트 (비즈니스 로직 없음)
  services/       비즈니스 로직 (일기 CRUD, 감정 분석)
  lib/            외부 서비스 클라이언트 및 환경변수 (supabase/, gemini/, env.ts)
  types/          공용 타입
supabase/schema.sql   DB 스키마
```

의존 방향: `app/components → services → lib`. Gemini 키는 서버(Route Handler)에서만 사용합니다.

## 실행 방법

1. 의존성 설치: `npm install`
2. 환경변수: `.env.example` 을 `.env.local` 로 복사 후 값 입력
3. Supabase SQL Editor에서 `supabase/schema.sql` 실행
4. 개발 서버: `npm run dev` → http://localhost:3000
5. 동작 확인: http://localhost:3000/api/health

## 스크립트

- `npm run dev` / `npm run build` / `npm start` / `npm run lint`

## 보안

`.env.local` 은 커밋하지 않습니다. `GEMINI_API_KEY` 에는 `NEXT_PUBLIC_` 접두사를 붙이지 마세요.
