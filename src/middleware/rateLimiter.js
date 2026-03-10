const rateLimit = require("express-rate-limit");

const globalLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 30,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: "Rate limit exceeded", code: "TOO_MANY_REQUESTS", status: 429 },
});

const llmLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: "Rate limit exceeded", code: "TOO_MANY_REQUESTS", status: 429 },
});

module.exports = { globalLimiter, llmLimiter };
