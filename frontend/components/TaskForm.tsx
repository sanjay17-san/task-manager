 "use client";

 import { useForm } from "react-hook-form";
import type { Task } from "../data/tasks";
import { zodResolver } from "@hookform/resolvers/zod";
import { taskSchema, type TaskFormData } from "../schemas/taskSchema";

type TaskFormProps = {
  onAdd: (task: Omit<Task, "id">) => void;
  onUpdate: (task: Task) => void;
  onClose: () => void;
  editingTask: Task | null;
};

export default function TaskForm({
  onAdd,
  onUpdate,
  onClose,
  editingTask,
}: TaskFormProps) {

  const{
    register,
    handleSubmit,
    formState: { errors },
    } = useForm<TaskFormData>({
      resolver: zodResolver(taskSchema),
        defaultValues: {
            title: editingTask?.title ?? "",
            description: editingTask?.description ?? "",
            status: editingTask?.status ?? "TODO",
        },
    });
        
        const onSubmit = (data: TaskFormData) => {
  if (editingTask) {
    onUpdate({
      ...data,
      id: editingTask.id,
    });
  } else {
    onAdd(data);
  }
  onClose();
};
  return (
    <div className="bg-white rounded-2xl shadow-xl p-8 w-full max-w-md">

      <h2 className="text-2xl font-bold text-slate-900 mb-6">
        {editingTask ? "Edit Task" : "Add New Task"}
      </h2>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">

        {/* Task Title */}

        <div>
          <label className="block font-medium mb-2">
            Task Title
          </label>

          <input
            type="text"
            placeholder="Enter task title"
             {...register("title")}
            className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:border-blue-500"
          />
          {errors.title && (
            <p className="text-red-500 text-sm mt-1">
              {errors.title.message}
            </p>
          )}

        </div>

        {/* Description */}

        <div>
          <label className="block font-medium mb-2">
            Description
          </label>

          <textarea
            placeholder="Enter task description"
            {...register("description")}
            rows={4}
            className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:border-blue-500 resize-none"
          />
          
        </div>

        {/* Status */}

        <div>
          <label className="block font-medium mb-2">
            Status
          </label>

          <select
            {...register("status")} 
            className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none"
          >
            <option value="TODO">Pending</option>
            <option value="IN_PROGRESS">In Progress</option>
            <option value="DONE">Completed</option>
          </select>
        </div>

        {/* Action Buttons */}

        <div className="flex justify-end gap-3">

          <button
            type="button"
            onClick={onClose}
            className="px-5 py-3 rounded-xl bg-gray-100 hover:bg-gray-200 cursor-pointer"
          >
            Cancel
          </button>

          <button
            type="submit"
            className="px-5 py-3 rounded-xl bg-blue-600 text-white hover:bg-blue-700 cursor-pointer"
          >
            {editingTask ? "Save Changes" : "Create Task"}
          </button>

        </div>

      </form>

    </div>
  );
}