"use client";

import {
  useQuery,
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";

import {
  getTasks,
  createTask,
  updateTask,
  deleteTask,
  TaskInput,
} from "../lib/tasks";

import { useAuth } from "../context/AuthContext";

export function useTasks() {
  const queryClient = useQueryClient();

  const { user } = useAuth();

  const queryKey = ["tasks", user?.id];

  const tasksQuery = useQuery({
    queryKey,
    queryFn: getTasks,
    enabled: !!user,
    retry: false,
  });

  const refreshTasks = () => {
    return queryClient.invalidateQueries({
      queryKey,
    });
  };

  const addMutation = useMutation({
    mutationFn: createTask,
    onSuccess: refreshTasks,
  });

  const updateMutation = useMutation({
    mutationFn: ({
      id,
      task,
    }: {
      id: number;
      task: Partial<TaskInput>;
    }) => updateTask(id, task),

    onSuccess: refreshTasks,
  });

  const deleteMutation = useMutation({
    mutationFn: deleteTask,
    onSuccess: refreshTasks,
  });

  return {
    tasks: tasksQuery.data ?? [],
    isLoading: tasksQuery.isLoading,
    isError: tasksQuery.isError,
    error: tasksQuery.error,

    addTask: addMutation.mutateAsync,
    editTask: updateMutation.mutateAsync,
    removeTask: deleteMutation.mutateAsync,
  };
}