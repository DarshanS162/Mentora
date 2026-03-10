const { z } = require("zod");

const createLessonSchema = z.object({
  title: z.string().min(1, "Title is required").max(255),
  description: z.string().optional(),
});

module.exports = { createLessonSchema };
