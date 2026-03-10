/**
 * @openapi
 * components:
 *   schemas:
 *     Booking:
 *       type: object
 *       properties:
 *         id:
 *           type: string
 *         lessonId:
 *           type: string
 *         studentId:
 *           type: string
 *         createdAt:
 *           type: string
 *           format: date-time
 *         updatedAt:
 *           type: string
 *           format: date-time
 *       required:
 *         - id
 *         - lessonId
 *         - studentId
 *
 *     CreateBookingRequest:
 *       type: object
 *       properties:
 *         lessonId:
 *           type: string
 *         studentId:
 *           type: string
 *       required:
 *         - lessonId
 *         - studentId
 */

