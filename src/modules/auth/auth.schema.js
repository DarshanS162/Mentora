const { z } = require("zod");

const signupSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(8, "Password must be at least 8 characters"),
  full_name: z.string().min(1, "Full name is required").max(255),
  role: z.enum(["parent", "mentor"], {
    errorMap: () => ({ message: "Role must be 'parent' or 'mentor'" }),
  }),
});

const loginSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(1, "Password is required"),
});

module.exports = { signupSchema, loginSchema };
