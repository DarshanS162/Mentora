const { Router } = require("express");
const { createSession, listSessionsForLesson, joinSession } = require("./sessions.controller");
const { authenticateJWT } = require("../../middleware/authenticate");
const { requireRole } = require("../../middleware/requireRole");
const { validateBody } = require("../../middleware/validate");
const { createSessionSchema, joinSessionSchema } = require("./sessions.schema");

const router = Router();

/**
 * @openapi
 * /sessions:
 *   post:
 *     summary: Create a new session for a lesson
 *     tags:
 *       - Sessions
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: "#/components/schemas/CreateSessionRequest"
 *     responses:
 *       201:
 *         description: Session created successfully.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: "#/components/schemas/Session"
 *       400:
 *         description: Validation error.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: "#/components/schemas/ErrorResponse"
 *       401:
 *         description: Unauthorized.
 *       403:
 *         description: Forbidden, requires mentor role.
 */
router.post("/sessions", authenticateJWT, requireRole("mentor"), validateBody(createSessionSchema), createSession);

/**
 * @openapi
 * /lessons/{id}/sessions:
 *   get:
 *     summary: List sessions for a lesson
 *     tags:
 *       - Sessions
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: Lesson ID
 *     responses:
 *       200:
 *         description: List of sessions.
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: "#/components/schemas/Session"
 *       401:
 *         description: Unauthorized.
 *       404:
 *         description: Lesson not found.
 */
router.get("/lessons/:id/sessions", authenticateJWT, listSessionsForLesson);

/**
 * @openapi
 * /sessions/{id}/join:
 *   post:
 *     summary: Join an existing session
 *     tags:
 *       - Sessions
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: Session ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: "#/components/schemas/JoinSessionRequest"
 *     responses:
 *       200:
 *         description: Session joined successfully.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: "#/components/schemas/Session"
 *       400:
 *         description: Validation error.
 *       401:
 *         description: Unauthorized.
 *       403:
 *         description: Forbidden, requires parent role.
 *       404:
 *         description: Session not found.
 */
router.post("/sessions/:id/join", authenticateJWT, requireRole("parent"), validateBody(joinSessionSchema), joinSession);

module.exports = router;
