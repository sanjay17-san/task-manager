import { z } from "zod";

export const createTaskSchema = z.object({
    title: z.string().trim().min(1, "title is required"),
    description: z.string(),
    status: z.enum(["TODO", "IN_PROGRESS", "DONE"]),
});

export const updateTaskSchema = createTaskSchema.partial();