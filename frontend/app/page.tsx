 "use client";

import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";
import StatCard from "@/components/StatCard";
import TaskTable from "@/components/TaskTable";

import { useTasks } from "../hooks/useTasks";
import { useAuth } from "@/context/AuthContext";
import ProtectedRoute from "../components/ProtectedRoute";
import { useRouter } from "next/navigation";

import type { Task } from "../data/tasks";
import type { TaskInput } from "../lib/tasks";

import {
  ListTodo,
  Clock,
  LoaderCircle,
  CircleCheck,
} from "lucide-react";

import { Suspense } from "react";

function Dashboard() {

  const {
    tasks,
    isLoading,
    isError,
    error,
    addTask,
    editTask,
    removeTask,
  } = useTasks();

  const { user, logoutUser } = useAuth();

  const router = useRouter();

  const taskList: Task[] = tasks;

  // Add Task
  const handleAddTask = async (task: TaskInput) => {
    try {
      await addTask(task);
    } catch (error) {
      alert(
        error instanceof Error
          ? error.message
          : "Failed to add task"
      );
    }
  };

  // Delete Task
  const handleDeleteTask = async (id: number) => {
    try {
      await removeTask(id);
    } catch (error) {
      alert(
        error instanceof Error
          ? error.message
          : "Failed to delete task"
      );
    }
  };

  // Update Task
  const handleUpdateTask = async (updatedTask: Task) => {
    try {
      const { id, title, description, status } = updatedTask;

      await editTask({
        id,
        task: {
          title,
          description,
          status,
        },
      });

    } catch (error) {
      alert(
        error instanceof Error
          ? error.message
          : "Failed to update task"
      );
    }
  };

  // Logout
  const handleLogout = async () => {
    try {
      await logoutUser();

      router.replace("/login");

    } catch {
      alert("Logout failed");
    }
  };

  // Calculate task statistics
  const totalTasks = taskList.length;

  const pendingTasks = taskList.filter(
    (task) => task.status === "TODO"
  ).length;

  const inProgressTasks = taskList.filter(
    (task) => task.status === "IN_PROGRESS"
  ).length;

  const completedTasks = taskList.filter(
    (task) => task.status === "DONE"
  ).length;

  return (
    <div className="min-h-screen flex bg-gray-100 text-slate-900">

      <Sidebar />

      <main className="flex-1 p-6">

        <Header />

        {/* User details and logout */}

        <div className="mt-4 flex items-center justify-between">

          <div>
            <h2 className="text-xl font-bold">
              Welcome, {user?.name}
            </h2>

            <p className="text-sm text-gray-500">
              {user?.email}
            </p>
          </div>

          <button
            onClick={handleLogout}
            className="cursor-pointer rounded-lg bg-red-500 px-4 py-2 text-white hover:bg-red-600"
          >
            Logout
          </button>

        </div>

        {/* Statistics Cards */}

        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">

          <StatCard
            title="Total Tasks"
            value={totalTasks}
            icon={ListTodo}
            color="bg-amber-100 text-amber-600"
            description="All available tasks"
          />

          <StatCard
            title="Pending"
            value={pendingTasks}
            icon={Clock}
            color="bg-amber-100 text-amber-600"
            description="Waiting to start"
          />

          <StatCard
            title="In Progress"
            value={inProgressTasks}
            icon={LoaderCircle}
            color="bg-purple-100 text-purple-600"
            description="Currently working"
          />

          <StatCard
            title="Completed"
            value={completedTasks}
            icon={CircleCheck}
            color="bg-green-100 text-green-600"
            description="Successfully finished"
          />

        </div>

        {/* Task Table */}

        <Suspense fallback={<p>Loading tasks...</p>}>

          {isLoading ? (

            <div className="mt-8 flex items-center justify-center gap-2">

              <LoaderCircle className="animate-spin" />

              <p>Loading tasks...</p>

            </div>

          ) : isError ? (

            <p className="mt-8 text-center text-red-500">
              {error?.message || "Failed to load tasks"}
            </p>

          ) : (

            <TaskTable
              tasks={taskList}
              onAdd={handleAddTask}
              onDelete={handleDeleteTask}
              onUpdate={handleUpdateTask}
            />

          )}

        </Suspense>

      </main>

    </div>
  );
}

// Protected Dashboard

export default function Home() {
  return (
    <ProtectedRoute>
      <Dashboard />
    </ProtectedRoute>
  );
}