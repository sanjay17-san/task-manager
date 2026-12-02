 "use client";
 import Sidebar from "@/components/Sidebar";
 import Header from "@/components/Header";
 import StatCard from "@/components/StatCard";
 import { tasks, type Task} from "../data/tasks"
 import TaskTable from "@/components/TaskTable";

 import {
  ListTodo,
  Clock,
  LoaderCircle,
  CircleCheck,
 } from "lucide-react"
import { useState,Suspense } from "react";


 

  export default function Home() {
    const [taskList, setTaskList]  = useState<Task[]>(tasks);
    const addTask = (task: Omit<Task, "id">) => {
  setTaskList((previousTasks) => {

    const newTask: Task = {
      ...task,
      id: Math.max(
        0,
        ...previousTasks.map((item) => item.id)
      ) + 1,
    };

    return [...previousTasks, newTask];

  });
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
    
  const deleteTask = (id: number) => {
    setTaskList((previousTasks) =>
    previousTasks.filter((task)=> task.id !== id)
    );
  };
  const updateTask = (updatedTask: Task) => {
  setTaskList((previousTasks) =>
    previousTasks.map((task) =>
      task.id === updatedTask.id
        ? updatedTask
        : task
    )
  );
};
    return (

      <div className="min-h-screen flex bg-gray-100 text-slate-900">
        <Sidebar/>
        <main className="flex-1 p-6">
        <Header/>

        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
          <StatCard
          title="Total Tasks"
          value={totalTasks}
          icon={ListTodo}
          color="bg-amber-100 text-amber-600"
          description="Waiting to start"/>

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
        <Suspense fallback={<p>Loading tasks...</p>}>
  <TaskTable 
  tasks={taskList}
  onAdd={addTask}
  onDelete={deleteTask}
  onUpdate={updateTask}
  />
</Suspense>
        </main>
      </div>
    )
  }
  