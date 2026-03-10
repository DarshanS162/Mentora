const { z } = require("zod");

const createSessionSchema = z.object({
  lesson_id: z.string().uuid("Invalid lesson ID"),
  date: z.string().datetime({ message: "Invalid date format (use ISO 8601)" }),
  topic: z.string().min(1, "Topic is required").max(255),
  summary: z.string().optional(),
});

const joinSessionSchema = z.object({
  student_id: z.string().uuid("Invalid student ID"),
});

module.exports = { createSessionSchema, joinSessionSchema };
