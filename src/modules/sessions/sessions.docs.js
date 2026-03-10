/**
 * @openapi
 * components:
 *   schemas:
 *     Session:
 *       type: object
 *       properties:
 *         id:
 *           type: string
 *         lessonId:
 *           type: string
 *         scheduledAt:
 *           type: string
 *           format: date-time
 *         createdAt:
 *           type: string
 *           format: date-time
 *         updatedAt:
 *           type: string
 *           format: date-time
 *       required:
 *         - id
 *         - lessonId
 *         - scheduledAt
 *
 *     CreateSessionRequest:
 *       type: object
 *       properties:
 *         lessonId:
 *           type: string
 *         scheduledAt:
 *           type: string
 *           format: date-time
 *       required:
 *         - lessonId
 *         - scheduledAt
 *
 *     JoinSessionRequest:
 *       type: object
 *       properties:
 *         bookingId:
 *           type: string
 *       required:
 *         - bookingId
 */

