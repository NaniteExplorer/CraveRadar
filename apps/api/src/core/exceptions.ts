/**
 * Domain exception hierarchy. Controllers/middleware map these to HTTP status
 * codes, so services can throw meaningfully without knowing about Express.
 */
export abstract class AppException extends Error {
  abstract readonly statusCode: number;
  abstract readonly code: string;

  constructor(message: string) {
    super(message);
    this.name = new.target.name;
  }
}

export class NotFoundException extends AppException {
  readonly statusCode = 404;
  readonly code = "NOT_FOUND";
}

export class ValidationException extends AppException {
  readonly statusCode = 400;
  readonly code = "VALIDATION_ERROR";
}
