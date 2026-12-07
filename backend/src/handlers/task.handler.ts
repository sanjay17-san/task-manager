 import { FastifyRequest, FastifyReply } from "fastify";

import {
  getAllTasks,
  getTaskById,
  createTask,
  updateTask,
  deleteTask,
} from "../services/task.service";

import {
  createTaskSchema,
  updateTaskSchema,
} from "../schemas/task.schema";

// Get all tasks
export const getTasksHandler = async (
  request: FastifyRequest,
  reply: FastifyReply
) => {
  const tasks = await getAllTasks(request.user.id);

  return reply.code(200).send(tasks);
};

// Get single task
export const getTaskByIdHandler = async (
  request: FastifyRequest,
  reply: FastifyReply
) => {
  const { id } = request.params as { id: string };
  const taskId = Number(id);

  if (!Number.isInteger(taskId) || taskId <= 0) {
    return reply.code(400).send({
      message: "Invalid task ID",
    });
  }

  const task = await getTaskById(
    taskId,
    request.user.id
  );

  if (!task) {
    return reply.code(404).send({
      message: "Task not found",
    });
  }

  return reply.code(200).send(task);
};

// Create task
export const createTaskHandler = async (
  request: FastifyRequest,
  reply: FastifyReply
) => {
  const result = createTaskSchema.safeParse(request.body);

  if (!result.success) {
    return reply.code(400).send({
      message: "Validation failed",
      errors: result.error.issues,
    });
  }

  const { title, description, status } = result.data;

  const task = await createTask(
    title,
    description,
    status,
    request.user.id
  );

  return reply.code(201).send(task);
};

// Update task
export const updateTaskHandler = async (
  request: FastifyRequest,
  reply: FastifyReply
) => {
  const { id } = request.params as { id: string };
  const taskId = Number(id);

  if (!Number.isInteger(taskId) || taskId <= 0) {
    return reply.code(400).send({
      message: "Invalid task ID",
    });
  }

  const result = updateTaskSchema.safeParse(request.body);

  if (!result.success) {
    return reply.code(400).send({
      message: "Validation failed",
      errors: result.error.issues,
    });
  }

  if (Object.keys(result.data).length === 0) {
    return reply.code(400).send({
      message: "No fields to update",
    });
  }

  const task = await updateTask(
    taskId,
    request.user.id,
    result.data
  );

  if (!task) {
    return reply.code(404).send({
      message: "Task not found",
    });
  }

  return reply.code(200).send(task);
};

// Delete task
export const deleteTaskHandler = async (
  request: FastifyRequest,
  reply: FastifyReply
) => {
  const { id } = request.params as { id: string };
  const taskId = Number(id);

  if (!Number.isInteger(taskId) || taskId <= 0) {
    return reply.code(400).send({
      message: "Invalid task ID",
    });
  }

  const task = await deleteTask(
    taskId,
    request.user.id
  );

  if (!task) {
    return reply.code(404).send({
      message: "Task not found",
    });
  }

  return reply.code(200).send({
    message: "Task deleted successfully",
  });
};