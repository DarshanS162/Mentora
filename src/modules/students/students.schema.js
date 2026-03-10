const { z } = require("zod");

const createStudentSchema = z.object({
  full_name: z.string().min(1, "Full name is required").max(255),
  age: z.number().int().positive("Age must be a positive integer").optional(),
});

module.exports = { createStudentSchema };
