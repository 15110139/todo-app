export type ApiErrorBody = {
  error: {
    code: string;
    message: string;
    details?: { field?: string; message: string }[];
  };
};

export class ApiClientError extends Error {
  readonly status: number;
  readonly code: string;
  readonly details: { field?: string; message: string }[];

  constructor(
    status: number,
    code: string,
    message: string,
    details: { field?: string; message: string }[] = []
  ) {
    super(message);
    this.name = 'ApiClientError';
    this.status = status;
    this.code = code;
    this.details = details;
  }
}

export const getApiErrorMessage = (error: unknown): string => {
  if (error instanceof ApiClientError) {
    return error.message;
  }
  if (error instanceof Error) {
    return error.message;
  }
  return 'Something went wrong. Please try again.';
};
