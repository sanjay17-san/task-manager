 import prisma from "../lib/prisma";
import { TaskStatus, Prisma } from "@prisma/client";

// Get all tasks belonging to the user
export const getAllTasks = async (userId: number) => {
  return prisma.task.findMany({
    where: { userId },
    orderBy: { createdAt: "desc" },
  });
};

// Get single task
export const getTaskById = async (
  id: number,
  userId: number
) => {
  return prisma.task.findFirst({
    where: { id, userId },
  });
};

// Create task
export const createTask = async (
  title: string,
  description: string,
  status: TaskStatus,
  userId: number
) => {
  return prisma.task.create({
    data: {
      title,
      description,
      status,
      userId,
    },
  });
};

// Update task
export const updateTask = async (
  id: number,
  userId: number,
  updatedData: {
    title?: string;
    description?: string;
    status?: TaskStatus;
  }
) => {
  try {
    return await prisma.task.update({
      where: { id, userId },
      data: updatedData,
    });
  } catch (error) {
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === "P2025"
    ) {
      return null;
    }

    throw error;
  }
};

// Delete task
export const deleteTask = async (
  id: number,
  userId: number
) => {
  try {
    return await prisma.task.delete({
      where: { id, userId },
    });
  } catch (error) {
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === "P2025"
    ) {
      return null;
    }

    throw error;
  }
};