const { Router } = require("express");
const { createLesson, listLessons, getLesson } = require("./lessons.controller");
const { authenticateJWT } = require("../../middleware/authenticate");
const { requireRole } = require("../../middleware/requireRole");
const { validateBody } = require("../../middleware/validate");
const { createLessonSchema } = require("./lessons.schema");

const router = Router();

/**
 * @openapi
 * /lessons:
 *   post:
 *     summary: Create a new lesson
 *     tags:
 *       - Lessons
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: "#/components/schemas/CreateLessonRequest"
 *     responses:
 *       201:
 *         description: Lesson created successfully.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: "#/components/schemas/Lesson"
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
router.post("/lessons", authenticateJWT, requireRole("mentor"), validateBody(createLessonSchema), createLesson);

/**
 * @openapi
 * /lessons:
 *   get:
 *     summary: List available lessons
 *     tags:
 *       - Lessons
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of lessons.
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: "#/components/schemas/Lesson"
 *       401:
 *         description: Unauthorized.
 */
router.get("/lessons", authenticateJWT, listLessons);

/**
 * @openapi
 * /lessons/{id}:
 *   get:
 *     summary: Get a lesson by ID
 *     tags:
 *       - Lessons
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
 *         description: Lesson details.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: "#/components/schemas/Lesson"
 *       401:
 *         description: Unauthorized.
 *       404:
 *         description: Lesson not found.
 */
router.get("/lessons/:id", authenticateJWT, getLesson);

module.exports = router;
