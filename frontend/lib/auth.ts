import { apiRequest } from "./api";

export const login = (email: string, password: string) => {
  return apiRequest("/auth/login", {
    method: "POST",
    body: JSON.stringify({ email, password }),
  });
};

export const register = (
  name: string,
  email: string,
  password: string
) => {
  return apiRequest("/auth/register", {
    method: "POST",
    body: JSON.stringify({ name, email, password }),
  });
};

export const logout = () => {
  return apiRequest("/auth/logout", {
    method: "POST",
    body: JSON.stringify({}),
  });
};

export const getCurrentUser = () => {
  return apiRequest("/auth/me");
};
