/**
 * Wraps an async Express route handler so any rejected promise / thrown
 * error is automatically forwarded to next(), reaching the central
 * error handler instead of crashing the process.
 */
const asyncHandler = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};

module.exports = asyncHandler;
