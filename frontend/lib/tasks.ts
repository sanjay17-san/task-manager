import { apiRequest } from "./api";

export interface TaskInput {
  title: string;
  description: string;
  status: "TODO" | "IN_PROGRESS" | "DONE";
}

export const getTasks = () => {
  return apiRequest("/tasks");
};

export const createTask = (task: TaskInput) => {
  return apiRequest("/tasks", {
    method: "POST",
    body: JSON.stringify(task),
  });
};

export const updateTask = (
  id: number,
  task: Partial<TaskInput>
) => {
  return apiRequest(`/tasks/${id}`, {
    method: "PATCH",
    body: JSON.stringify(task),
  });
};

export const deleteTask = (id: number) => {
  return apiRequest(`/tasks/${id}`, {
    method: "DELETE",
  });
};