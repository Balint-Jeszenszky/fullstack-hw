export interface BackendErrorBody {
  code?: string;
  description?: string;
}

export class ApiError extends Error {
  public readonly status?: number;
  public readonly code?: string;
  public readonly description?: string;

  constructor(message: string, options?: { status?: number; code?: string; description?: string }) {
    super(message);
    this.status = options?.status;
    this.code = options?.code;
    this.description = options?.description;
  }
}
