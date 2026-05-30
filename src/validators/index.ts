import { z } from "zod";

export const signupSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  password: z.string().min(8, "Password must be at least 8 characters"),
});

export const loginSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(1, "Password is required"),
});

export const reviewSchema = z.object({
  content: z.string().min(20, "Review must be at least 20 characters"),
  rating: z.number().int().min(1).max(5),
});

export const collegeQuerySchema = z.object({
  search: z.string().optional(),
  state: z.string().optional(),
  type: z.string().optional(),
  minFees: z.coerce.number().optional(),
  maxFees: z.coerce.number().optional(),
  minRating: z.coerce.number().optional(),
  sortBy: z.enum(["rating", "fees_asc", "fees_desc", "name"]).optional().default("rating"),
  page: z.coerce.number().int().positive().optional().default(1),
  limit: z.coerce.number().int().positive().max(50).optional().default(12),
});

export type SignupInput = z.infer<typeof signupSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
export type ReviewInput = z.infer<typeof reviewSchema>;
export type CollegeQuery = z.infer<typeof collegeQuerySchema>;

export function firstError(e: z.ZodError): string {
  return e.issues[0]?.message ?? "Validation error";
}
