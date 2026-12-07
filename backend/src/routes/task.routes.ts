 import { FastifyInstance } from "fastify";

import {
    getTasksHandler,
    createTaskHandler,
    getTaskByIdHandler,
    updateTaskHandler,
    deleteTaskHandler
} from "../handlers/task.handler";
 import { authenticate } from "../middleware/auth.middleware";
export default async function taskRoutes(
    app: FastifyInstance
) {
     app.addHook("preHandler", authenticate);
    app.get("/tasks", getTasksHandler);

    app.post("/tasks", createTaskHandler);

    app.get("/tasks/:id", getTaskByIdHandler);

    app.patch("/tasks/:id", updateTaskHandler);
    app.delete("/tasks/:id", deleteTaskHandler);
}