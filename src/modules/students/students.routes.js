const { Router } = require("express");
const { createStudent, listStudents } = require("./students.controller");
const { authenticateJWT } = require("../../middleware/authenticate");
const { requireRole } = require("../../middleware/requireRole");
const { validateBody } = require("../../middleware/validate");
const { createStudentSchema } = require("./students.schema");

const router = Router();

/**
 * @openapi
 * /students:
 *   post:
 *     summary: Create a new student
 *     tags:
 *       - Students
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: "#/components/schemas/CreateStudentRequest"
 *     responses:
 *       201:
 *         description: Student created successfully.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: "#/components/schemas/Student"
 *       400:
 *         description: Validation error.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: "#/components/schemas/ErrorResponse"
 *       401:
 *         description: Unauthorized.
 *       403:
 *         description: Forbidden, requires parent role.
 */
router.post("/students", authenticateJWT, requireRole("parent"), validateBody(createStudentSchema), createStudent);

/**
 * @openapi
 * /students:
 *   get:
 *     summary: List students for the current parent
 *     tags:
 *       - Students
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of students.
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: "#/components/schemas/Student"
 *       401:
 *         description: Unauthorized.
 *       403:
 *         description: Forbidden, requires parent role.
 */
router.get("/students", authenticateJWT, requireRole("parent"), listStudents);

module.exports = router;
