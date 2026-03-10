const { z } = require("zod");

const createBookingSchema = z.object({
  student_id: z.string().uuid("Invalid student ID"),
  lesson_id: z.string().uuid("Invalid lesson ID"),
});

module.exports = { createBookingSchema };
