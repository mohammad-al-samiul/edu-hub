import z from "zod";

const registerUserSchema = z.object({
  body: z.object({
    name: z
      .string()
      .min(1, "Name is required")
      .min(2, "Name must be at least 2 characters"),

    email: z.email().min(1, "Email is required"),
    password: z
      .string()
      .min(1, "Password is required")
      .min(6, "Password must be at least 6 characters long!"),
  }),
});

const loginUserSchema = z.object({
  body: z.object({
    email: z.email().min(1, "Email is required"),
    password: z.string().min(1, "Password is required"),
  }),
});

export const AuthValidation = {
  registerUserSchema,
  loginUserSchema,
};
