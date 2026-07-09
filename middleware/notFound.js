const AppError = require("../utils/AppError");

/**
 * Catches any request that didn't match a defined route and forwards
 * a 404 AppError to the central error handler.
 */
const notFound = (req, res, next) => {
  next(new AppError(`Route not found - ${req.originalUrl}`, 404));
};

module.exports = notFound;
