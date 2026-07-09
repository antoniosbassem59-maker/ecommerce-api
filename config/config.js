/**
 * Centralized application configuration, pulled from environment variables.
 * Import this instead of reading process.env directly across the codebase.
 */
const config = {
  port: process.env.PORT || 5000,
  nodeEnv: process.env.NODE_ENV || "development",
  mongoUri: process.env.MONGO_URI,
};

module.exports = config;
