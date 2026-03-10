/**
 * @openapi
 * components:
 *   schemas:
 *     SignupRequest:
 *       type: object
 *       properties:
 *         email:
 *           type: string
 *           format: email
 *         password:
 *           type: string
 *           format: password
 *         role:
 *           type: string
 *           enum: [parent, mentor]
 *       required:
 *         - email
 *         - password
 *         - role
 *
 *     LoginRequest:
 *       type: object
 *       properties:
 *         email:
 *           type: string
 *           format: email
 *         password:
 *           type: string
 *           format: password
 *       required:
 *         - email
 *         - password
 *
 *     AuthTokenResponse:
 *       type: object
 *       properties:
 *         token:
 *           type: string
 *       required:
 *         - token
 */

