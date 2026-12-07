 import { FastifyInstance } from "fastify";

import {
  registerHandler,
  loginHandler,
  logoutHandler,
  meHandler,
} from "../handlers/auth.handler";

export default async function authRoutes(
  app: FastifyInstance
) {
  app.post("/register", registerHandler);
  app.post("/login", loginHandler);
  app.post("/logout", logoutHandler);
  app.get("/me", meHandler);
}