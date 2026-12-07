 import { FastifyRequest, FastifyReply } from "fastify";
import { Prisma } from "@prisma/client";

import {
  registerSchema,
  loginSchema,
} from "../schemas/auth.schema";

import {
  registerUser,
  loginUser,
} from "../services/auth.service";

import prisma from "../lib/prisma";

// Register
export const registerHandler = async (
  request: FastifyRequest,
  reply: FastifyReply
) => {
  const result = registerSchema.safeParse(request.body);

  if (!result.success) {
    return reply.code(400).send({
      message: "Validation failed",
      errors: result.error.issues,
    });
  }

  const { name, email, password } = result.data;

  try {
    const user = await registerUser(name, email, password);

    if (!user) {
      return reply.code(409).send({
        message: "Email already exists",
      });
    }

    return reply.code(201).send({
      message: "User registered successfully",
      user,
    });
  } catch (error) {
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === "P2002"
    ) {
      return reply.code(409).send({
        message: "Email already exists",
      });
    }

    request.log.error(error);

    return reply.code(500).send({
      message: "Internal server error",
    });
  }
};

// Login
export const loginHandler = async (
  request: FastifyRequest,
  reply: FastifyReply
) => {
  const result = loginSchema.safeParse(request.body);

  if (!result.success) {
    return reply.code(400).send({
      message: "Validation failed",
      errors: result.error.issues,
    });
  }

  const { email, password } = result.data;

  const user = await loginUser(email, password);

  if (!user) {
    return reply.code(401).send({
      message: "Invalid email or password",
    });
  }

  const token = await reply.jwtSign({
    id: user.id,
    email: user.email,
  });

  reply.setCookie("token", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24,
  });

  return reply.code(200).send({
    message: "Login successful",
    user,
  });
};

// Logout
export const logoutHandler = async (
  request: FastifyRequest,
  reply: FastifyReply
) => {
  reply.clearCookie("token", {
    path: "/",
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
  });

  return reply.code(200).send({
    message: "Logout successful",
  });
};

// Get current user
export const meHandler = async (
  request: FastifyRequest,
  reply: FastifyReply
) => {
  try {
    await request.jwtVerify({ onlyCookie: true });
  } catch {
    return reply.code(401).send({
      message: "Unauthorized",
    });
  }

  const user = await prisma.user.findUnique({
    where: {
      id: request.user.id,
    },
    select: {
      id: true,
      name: true,
      email: true,
    },
  });

  if (!user) {
    return reply.code(401).send({
      message: "User not found",
    });
  }

  return reply.code(200).send({ user });
};