 
"use client";

import { useState } from "react";

import {
  useReactTable,
  getCoreRowModel,
  getFilteredRowModel,
  getSortedRowModel,
  getPaginationRowModel,
  flexRender,
  type ColumnDef,
  type ColumnFiltersState,
  type SortingState,
  type PaginationState,
} from "@tanstack/react-table";

import type { Task } from "../data/tasks";
import TaskForm from "./TaskForm";
import DeleteModel from "./DeleteModel";

import {
  Clock,
  LoaderCircle,
  CircleCheck,
  Pencil,
  Trash2,
  Search,
  ArrowUpDown,
  ArrowUp,
  ArrowDown,
  Plus,
  X,
} from "lucide-react";

type TaskTableProps = {
  tasks: Task[];
  onAdd: (task: Omit<Task, "id">) => void;
  onDelete: (id: number) => void;
  onUpdate: (task: Task) => void;
};

// Column Definitions

export default function TaskTable({ tasks,onAdd,onDelete,onUpdate }: TaskTableProps) {

  // React State

  const [search, setSearch] = useState("");

  const [showForm, setShowForm] = useState(false);

  const [selectedTask, setSelectedTask] =
  useState<Task | null>(null);

  const [editingTask, setEditingTask] =
  useState<Task | null>(null);

  const [columnFilters, setColumnFilters] =
    useState<ColumnFiltersState>([]);

  const [sorting, setSorting] =
    useState<SortingState>([]);

  const [pagination, setPagination] =
    useState<PaginationState>({
      pageIndex: 0,
      pageSize: 3,
    });


    const columns: ColumnDef<Task>[] = [
  {
    accessorKey: "title",
    header: "Title",
  },
  {
    accessorKey: "description",
    header: "Description",
  },
  {
    accessorKey: "status",
    header: "Status",
    filterFn: "equals",

    cell: ({ row }) => {
      const status = row.original.status;

      if (status === "DONE") {
        return (
          <span className="inline-flex items-center gap-2 bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-semibold">
            <CircleCheck size={14} />
            Completed
          </span>
        );
      }

      if (status === "IN_PROGRESS") {
        return (
          <span className="inline-flex items-center gap-2 bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-xs font-semibold">
            <LoaderCircle size={14} />
            In Progress
          </span>
        );
      }

      return (
        <span className="inline-flex items-center gap-2 bg-amber-100 text-amber-700 px-3 py-1 rounded-full text-xs font-semibold">
          <Clock size={14} />
          Pending
        </span>
      );
    },
  },

  // Edit and Delete Actions

  {
    id: "actions",
    header: "Actions",
    enableSorting: false,

    cell: ({ row }) => {

      return (
        <div className="flex items-center gap-3">
          <button
            title="Edit task"
            onClick={() => {
                setEditingTask(row.original);
                setShowForm(true);
            }}
            className="p-2 bg-blue-100 text-blue-600 rounded-lg hover:bg-blue-600 hover:text-white transition-all duration-300 cursor-pointer"
          >
            <Pencil size={18} />
          </button>

          <button
            title="Delete task"
            onClick={() => setSelectedTask
                 (row.original)}
                
                 
            className="p-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-600 hover:text-white transition-all duration-300 cursor-pointer"
          >
            <Trash2 size={18} />
          </button>
        </div>
      );
    },
  },
];

  // TanStack Table Configuration

  const table = useReactTable({
    data: tasks,
    columns,

    state: {
      globalFilter: search,
      columnFilters,
      sorting,
      pagination,
    },

    onGlobalFilterChange: setSearch,
    onColumnFiltersChange: setColumnFilters,
    onSortingChange: setSorting,
    onPaginationChange: setPagination,

    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
  });

  return (
    <div className="w-full min-w-0 mt-8 bg-white rounded-2xl shadow-sm p-6">

      {/* Heading and Add Task Button */}

      <div className="flex items-center justify-between mb-6">

        <h2 className="text-xl font-bold">
          My Tasks
        </h2>

        <button
          onClick={() => {
            setEditingTask(null);
            setShowForm(true)}}
          className="flex items-center gap-2 bg-blue-600 text-white px-5 py-3 rounded-xl hover:bg-blue-700 hover:shadow-lg transition-all duration-300 cursor-pointer"
        >
          <Plus size={20} />
          Add Task
        </button>

      </div>

      {/* Search and Status Filter */}

      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">

        <div className="relative w-full max-w-sm">

          <Search
            size={20}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
          />

          <input
            type="text"
            placeholder="Search tasks..."
            value={search}
            onChange={(event) =>
              setSearch(event.target.value)
            }
            className="w-full border border-gray-300 rounded-xl pl-10 pr-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition"
          />

        </div>

        <select
          value={
            (table.getColumn("status")
              ?.getFilterValue() as string) ?? "ALL"
          }
          onChange={(event) =>
            table.getColumn("status")?.setFilterValue(
              event.target.value === "ALL"
                ? undefined
                : event.target.value
            )
          }
          className="border border-gray-300 rounded-xl px-4 py-3 bg-white outline-none cursor-pointer"
        >
          <option value="ALL">All Tasks</option>
          <option value="TODO">Pending</option>
          <option value="IN_PROGRESS">In Progress</option>
          <option value="DONE">Completed</option>
        </select>

      </div>

      {/* Task Table */}

      <div className="overflow-x-auto">

        <table className="w-full min-w-[600px] text-left">

          {/* Table Headings */}

          <thead className="bg-gray-100 text-gray-600">

            {table.getHeaderGroups().map((headerGroup) => (
              <tr key={headerGroup.id}>

                {headerGroup.headers.map((header) => (
                  <th key={header.id} className="p-4">

                    <div
                      onClick={
                        header.column.getToggleSortingHandler()
                      }
                      className={`flex items-center gap-2 ${
                        header.column.getCanSort()
                          ? "cursor-pointer select-none"
                          : ""
                      }`}
                    >

                      {flexRender(
                        header.column.columnDef.header,
                        header.getContext()
                      )}

                      {header.column.getCanSort() && (
                        <>
                          {header.column.getIsSorted() === "asc" ? (
                            <ArrowUp size={16} />
                          ) : header.column.getIsSorted() === "desc" ? (
                            <ArrowDown size={16} />
                          ) : (
                            <ArrowUpDown size={16} />
                          )}
                        </>
                      )}

                    </div>

                  </th>
                ))}

              </tr>
            ))}

          </thead>

          {/* Table Body */}

          <tbody>

            {table.getRowModel().rows.length === 0 ? (

              <tr>
                <td
                  colSpan={columns.length}
                  className="p-10 text-center text-gray-500"
                >
                  No tasks found.
                </td>
              </tr>

            ) : (

              table.getRowModel().rows.map((row) => (
                <tr
                  key={row.id}
                  className="border-b border-gray-100 hover:bg-gray-50"
                >

                  {row.getVisibleCells().map((cell) => (
                    <td key={cell.id} className="p-4">

                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext()
                      )}

                    </td>
                  ))}

                </tr>
              ))

            )}

          </tbody>

        </table>

      </div>

      {/* Pagination */}

      <div className="flex items-center justify-between mt-6">

        <button
          onClick={() => table.previousPage()}
          disabled={!table.getCanPreviousPage()}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
        >
          Previous
        </button>

        <span className="text-sm font-semibold text-gray-600">

          Page{" "}
          {table.getPageCount() === 0
            ? 0
            : table.getState().pagination.pageIndex + 1}
          {" "}of {table.getPageCount()}

        </span>

        <button
          onClick={() => table.nextPage()}
          disabled={!table.getCanNextPage()}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
        >
          Next
        </button>

      </div>

      {/* Add Task Popup Modal */}

      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">

          <div className="relative w-full max-w-md animate-[modalIn_0.3s_ease-out]">

            <button
              onClick={() => setShowForm(false)}
              className="absolute top-4 right-4 p-2 rounded-lg text-gray-500 hover:bg-red-100 hover:text-red-600 transition cursor-pointer"
              aria-label="Close form"
            >
              <X size={22} />
            </button>

            <TaskForm 
            onAdd={onAdd} 
            onUpdate={onUpdate}
            editingTask={editingTask}
            onClose={() => {setShowForm(false);
                setEditingTask(null)}}
            
            />

            
            

          </div>

        </div>
      )}
      {selectedTask && (
  <DeleteModel
    taskTitle={selectedTask.title}
    onConfirm={() => {
      onDelete(selectedTask.id);
      setSelectedTask(null);
    }}
    onClose={() => setSelectedTask(null)}
  />
)}



    </div>
  );
}
