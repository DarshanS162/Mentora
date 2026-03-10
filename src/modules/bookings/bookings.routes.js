const { Router } = require("express");
const { createBooking, listBookings } = require("./bookings.controller");
const { authenticateJWT } = require("../../middleware/authenticate");
const { requireRole } = require("../../middleware/requireRole");
const { validateBody } = require("../../middleware/validate");
const { createBookingSchema } = require("./bookings.schema");

const router = Router();

/**
 * @openapi
 * /bookings:
 *   post:
 *     summary: Create a new booking
 *     tags:
 *       - Bookings
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: "#/components/schemas/CreateBookingRequest"
 *     responses:
 *       201:
 *         description: Booking created successfully.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: "#/components/schemas/Booking"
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
router.post("/bookings", authenticateJWT, requireRole("parent"), validateBody(createBookingSchema), createBooking);

/**
 * @openapi
 * /bookings:
 *   get:
 *     summary: List bookings for the current parent
 *     tags:
 *       - Bookings
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of bookings.
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: "#/components/schemas/Booking"
 *       401:
 *         description: Unauthorized.
 *       403:
 *         description: Forbidden, requires parent role.
 */
router.get("/bookings", authenticateJWT, requireRole("parent"), listBookings);

module.exports = router;
