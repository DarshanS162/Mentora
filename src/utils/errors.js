class AppError extends Error {
  constructor(status, code, message) {
    super(message);
    this.name = "AppError";
    this.status = status;
    this.code = code;
  }
}

class BadRequestError extends AppError {
  constructor(message) {
    super(400, "BAD_REQUEST", message);
  }
}

class UnauthorizedError extends AppError {
  constructor(message = "Authentication required") {
    super(401, "UNAUTHORIZED", message);
  }
}

class ForbiddenError extends AppError {
  constructor(message = "Insufficient permissions") {
    super(403, "FORBIDDEN", message);
  }
}

class NotFoundError extends AppError {
  constructor(resource) {
    super(404, "NOT_FOUND", `${resource} not found`);
  }
}

class ConflictError extends AppError {
  constructor(message) {
    super(409, "CONFLICT", message);
  }
}

class PayloadTooLargeError extends AppError {
  constructor(message) {
    super(413, "PAYLOAD_TOO_LARGE", message);
  }
}

class TooManyRequestsError extends AppError {
  constructor(message = "Rate limit exceeded") {
    super(429, "TOO_MANY_REQUESTS", message);
  }
}

class BadGatewayError extends AppError {
  constructor(message) {
    super(502, "BAD_GATEWAY", message);
  }
}

module.exports = {
  AppError,
  BadRequestError,
  UnauthorizedError,
  ForbiddenError,
  NotFoundError,
  ConflictError,
  PayloadTooLargeError,
  TooManyRequestsError,
  BadGatewayError,
};
