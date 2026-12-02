import { z } from "zod";

export const taskSchema = z.object({

  title: z.string().trim().min(1, "Task title is required"),

  description: z.string().trim(),

  status: z.enum(["TODO", "IN_PROGRESS", "DONE"]),

});

export type TaskFormData = z.infer<typeof taskSchema>;