import { EMOTION_THEMES, type EmotionType } from "@/lib/emotion-theme";
import { AppError } from "@/lib/errors";
import type { CreateDiaryInput, MoodAnalysis, UpdateDiaryInput } from "@/types/mood";

export const LIMITS = {
  titleMax: 50,
  contentMin: 10,
  contentMax: 1000,
  keywordsMax: 5,
  keywordMax: 20,
  comfortMax: 300,
  descriptionMax: 500,
} as const;

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

type Obj = Record<string, unknown>;
const isObj = (v: unknown): v is Obj => typeof v === "object" && v !== null && !Array.isArray(v);

function text(
  value: unknown,
  label: string,
  min: number,
  max: number,
  errors: string[],
): string {
  if (typeof value !== "string") {
    errors.push(`${label}은(는) 문자열이어야 합니다.`);
    return "";
  }
  const v = value.trim();
  if (v.length < min || v.length > max) {
    errors.push(`${label}은(는) ${min}~${max}자여야 합니다.`);
  }
  return v;
}

function validateAnalysis(value: unknown, errors: string[]): MoodAnalysis {
  const empty: MoodAnalysis = { emotion: "calm", keywords: [], comfort: "", description: "" };
  if (!isObj(value)) {
    errors.push("analysis(분석 결과)가 필요합니다.");
    return empty;
  }
  let emotion: EmotionType = "calm";
  if (
    typeof value.emotion === "string" &&
    Object.prototype.hasOwnProperty.call(EMOTION_THEMES, value.emotion)
  ) {
    emotion = value.emotion as EmotionType;
  } else {
    errors.push("emotion은 joy, calm, sad, anxious, angry 중 하나여야 합니다.");
  }

  let keywords: string[] = [];
  if (
    Array.isArray(value.keywords) &&
    value.keywords.length >= 1 &&
    value.keywords.length <= LIMITS.keywordsMax &&
    value.keywords.every(
      (k) => typeof k === "string" && k.trim().length >= 1 && k.trim().length <= LIMITS.keywordMax,
    )
  ) {
    keywords = (value.keywords as string[]).map((k) => k.trim());
  } else {
    errors.push(
      `keywords는 1~${LIMITS.keywordsMax}개, 각 ${LIMITS.keywordMax}자 이하의 문자열 배열이어야 합니다.`,
    );
  }

  return {
    emotion,
    keywords,
    comfort: text(value.comfort, "comfort", 1, LIMITS.comfortMax, errors),
    description: text(value.description ?? "", "description", 0, LIMITS.descriptionMax, errors),
  };
}

function fail(errors: string[]): never {
  throw new AppError("VALIDATION", "입력값이 올바르지 않습니다.", errors);
}

export function parseAnalysis(value: unknown): MoodAnalysis {
  const errors: string[] = [];
  const analysis = validateAnalysis(value, errors);
  if (errors.length) fail(errors);
  return analysis;
}

export function parseAnalyzeRequest(body: unknown): { title: string; content: string } {
  if (!isObj(body)) throw new AppError("BAD_REQUEST", "요청 본문이 올바르지 않습니다.");
  const errors: string[] = [];
  const input = {
    title: text(body.title, "title", 1, LIMITS.titleMax, errors),
    content: text(body.content, "content", LIMITS.contentMin, LIMITS.contentMax, errors),
  };
  if (errors.length) fail(errors);
  return input;
}

export function parseId(id: string): string {
  if (!UUID_RE.test(id)) throw new AppError("VALIDATION", "올바르지 않은 일기 ID입니다.");
  return id;
}

export function parseCreate(body: unknown): CreateDiaryInput {
  if (!isObj(body)) throw new AppError("BAD_REQUEST", "요청 본문이 올바르지 않습니다.");
  const errors: string[] = [];
  const input = {
    title: text(body.title, "title", 1, LIMITS.titleMax, errors),
    content: text(body.content, "content", LIMITS.contentMin, LIMITS.contentMax, errors),
    analysis: validateAnalysis(body.analysis, errors),
  };
  if (errors.length) fail(errors);
  return input;
}

export function parseUpdate(body: unknown): UpdateDiaryInput {
  if (!isObj(body)) throw new AppError("BAD_REQUEST", "요청 본문이 올바르지 않습니다.");
  const errors: string[] = [];
  const input: UpdateDiaryInput = {};
  if ("title" in body) input.title = text(body.title, "title", 1, LIMITS.titleMax, errors);
  if ("content" in body) {
    input.content = text(body.content, "content", LIMITS.contentMin, LIMITS.contentMax, errors);
  }
  if ("analysis" in body) input.analysis = validateAnalysis(body.analysis, errors);
  if (Object.keys(input).length === 0 && errors.length === 0) {
    errors.push("수정할 항목(title, content, analysis)이 없습니다.");
  }
  if (errors.length) fail(errors);
  return input;
}
