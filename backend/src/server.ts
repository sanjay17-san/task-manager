 import "dotenv/config";
import Fastify from "fastify";
import cors from "@fastify/cors";
import jwt from "@fastify/jwt";
import cookie from "@fastify/cookie";

import taskRoutes from "./routes/task.routes";
import authRoutes from "./routes/auth.routes";
import prisma from "./lib/prisma";

const app = Fastify({
  logger: true,
});

app.register(cors, {
  origin: "http://localhost:3000",
  credentials: true,
});

app.register(cookie);

const jwtSecret = process.env.JWT_SECRET;

if (!jwtSecret) {
  throw new Error("JWT_SECRET is missing");
}

app.register(jwt, {
  secret: jwtSecret,
  cookie: {
    cookieName: "token",
    signed: false,
  },
  sign: {
    expiresIn: "1d",
  },
});

app.get("/", async () => {
  return {
    message: "Task Manager Backend is Running",
  };
});

app.register(authRoutes, {
  prefix: "/api/auth",
});

app.register(taskRoutes, {
  prefix: "/api",
});

app.addHook("onClose", async () => {
  await prisma.$disconnect();
});

const start = async () => {
  try {
    await prisma.$connect();

    console.log("PostgreSQL connected successfully");

    await app.listen({
      port: 5000,
      host: "localhost",
    });

    console.log(app.printRoutes());

  } catch (error) {
    app.log.error(error);
    await prisma.$disconnect();
    process.exit(1);
  }
};

start();