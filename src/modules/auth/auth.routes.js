const { Router } = require("express");
const { signup, login, me } = require("./auth.controller");
const { validateBody } = require("../../middleware/validate");
const { authenticateJWT } = require("../../middleware/authenticate");
const { signupSchema, loginSchema } = require("./auth.schema");

const router = Router();

/**
 * @openapi
 * /auth/signup:
 *   post:
 *     summary: Sign up a new user
 *     tags:
 *       - Auth
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: "#/components/schemas/SignupRequest"
 *     responses:
 *       201:
 *         description: User created successfully.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: "#/components/schemas/AuthTokenResponse"
 *       400:
 *         description: Validation error.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: "#/components/schemas/ErrorResponse"
 */
router.post("/auth/signup", validateBody(signupSchema), signup);

/**
 * @openapi
 * /auth/login:
 *   post:
 *     summary: Log in a user
 *     tags:
 *       - Auth
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: "#/components/schemas/LoginRequest"
 *     responses:
 *       200:
 *         description: Login successful, returns JWT.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: "#/components/schemas/AuthTokenResponse"
 *       401:
 *         description: Invalid credentials.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: "#/components/schemas/ErrorResponse"
 */
router.post("/auth/login", validateBody(loginSchema), login);

/**
 * @openapi
 * /me:
 *   get:
 *     summary: Get current authenticated user
 *     tags:
 *       - Auth
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Details of the current user.
 *       401:
 *         description: Unauthorized.
 */
router.get("/me", authenticateJWT, me);

module.exports = router;
