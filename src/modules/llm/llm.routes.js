const { Router } = require("express");
const { summarize } = require("./llm.controller");
const { authenticateJWT } = require("../../middleware/authenticate");
const { llmLimiter } = require("../../middleware/rateLimiter");

const router = Router();

/**
 * @openapi
 * /llm/summarize:
 *   post:
 *     summary: Summarize text using the LLM
 *     tags:
 *       - LLM
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: "#/components/schemas/SummarizeRequest"
 *     responses:
 *       200:
 *         description: Summary generated successfully.
 *       400:
 *         description: Validation error.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: "#/components/schemas/ErrorResponse"
 *       401:
 *         description: Unauthorized.
 *       429:
 *         description: Rate limit exceeded.
 */
router.post("/llm/summarize", authenticateJWT, llmLimiter, summarize);

module.exports = router;
