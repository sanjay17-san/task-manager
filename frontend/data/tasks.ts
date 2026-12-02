 export type Task = {
  id: number;
  title: string;
  description: string;
  status: "TODO" | "IN_PROGRESS" | "DONE";
};

export const tasks: Task[] = [
  {
    id: 1,
    title: "Learn React",
    description: "Complete React fundamentals",
    status: "DONE",
  },
  {
    id: 2,
    title: "Build Dashboard",
    description: "Create Task Manager UI",
    status: "IN_PROGRESS",
  },
  {
    id: 3,
    title: "Learn Fastify",
    description: "Understand backend APIs",
    status: "TODO",
  },
  {
    id: 4,
    title: "Connect Database",
    description: "Configure PostgreSQL",
    status: "TODO",
  },
  {
    id: 5,
    title: "Learn TypeScript",
    description: "Understand types and interfaces",
    status: "DONE",
  },
];