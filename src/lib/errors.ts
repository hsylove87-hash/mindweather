export type ErrorCode = "VALIDATION" | "NOT_FOUND" | "DB_ERROR" | "CONFIG" | "BAD_REQUEST" | "AI_ERROR" | "RATE_LIMIT";

const STATUS: Record<ErrorCode, number> = {
  VALIDATION: 400,
  BAD_REQUEST: 400,
  NOT_FOUND: 404,
  DB_ERROR: 500,
  CONFIG: 500,
  AI_ERROR: 502,
  RATE_LIMIT: 429,
};

export class AppError extends Error {
  readonly code: ErrorCode;
  readonly details?: string[];

  constructor(code: ErrorCode, message: string, details?: string[]) {
    super(message);
    this.code = code;
    this.details = details;
  }

  get status() {
    return STATUS[this.code];
  }
}
