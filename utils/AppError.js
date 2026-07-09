/**
 * Custom error class used across the app for predictable, operational errors
 * (e.g. "not found", "bad request") so the central error handler can format
 * a consistent JSON response.
 */
class AppError extends Error {
  constructor(message, statusCode) {
    super(message);

    this.statusCode = statusCode;
    this.status = `${statusCode}`.startsWith("4") ? "fail" : "error";
    this.isOperational = true;

    Error.captureStackTrace(this, this.constructor);
  }
}

module.exports = AppError;
