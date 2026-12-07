import { z } from "zod";

export const registerSchema = z.object({
  name: z.string().trim().min(2, "Name is required"),

  email: z.string().trim().email("Invalid email address"),

  password: z.string()
    .min(8, "Password must contain at least 8 characters")
    .refine(
      (password) => Buffer.byteLength(password, "utf8") <= 72,
      "Password must not exceed 72 bytes"
    ),
});
export const loginSchema = z.object({
    email: z.string().trim().email("Invalid email address"),
    password: z.string()
    .min(1,"password is required")
    .refine(
        (password) => Buffer.byteLength(password, "utf8") <= 72,
        "password must not exceed 72 bytes"
    )
})