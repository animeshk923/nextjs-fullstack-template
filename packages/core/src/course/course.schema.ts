import { z } from "zod";

export const CreateCourseSchema = z.object({
  code: z.string().min(2).max(20),
  name: z.string().min(3).max(200),
  description: z.string().optional(),
  credits: z.number().int().min(1).max(12).default(3),
  semester: z.string(),
  year: z.number().int().min(2000).max(2100),
});

export const UpdateCourseSchema = CreateCourseSchema.partial();

export const EnrollStudentSchema = z.object({
  userId: z.string(),
  courseId: z.string(),
});

export type CreateCourseInput = z.infer<typeof CreateCourseSchema>;
export type UpdateCourseInput = z.infer<typeof UpdateCourseSchema>;
export type EnrollStudentInput = z.infer<typeof EnrollStudentSchema>;
