 "use client";

import { Trash2, X } from "lucide-react";

type DeleteModalProps = {
  taskTitle: string;
  onConfirm: () => void;
  onClose: () => void;
};

export default function DeleteModal({
  taskTitle,
  onConfirm,
  onClose,
}: DeleteModalProps) {

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">

      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="delete-title"
        className="relative bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md animate-[modalIn_0.3s_ease-out]"
      >

        {/* Close Button */}

        <button
          onClick={onClose}
          aria-label="Close confirmation"
          className="absolute top-4 right-4 p-2 rounded-lg text-gray-500 hover:bg-gray-100 cursor-pointer"
        >
          <X size={22} />
        </button>

        {/* Delete Icon */}

        <div className="mx-auto w-16 h-16 flex items-center justify-center bg-red-100 text-red-600 rounded-full">

          <Trash2 size={32} />

        </div>

        {/* Heading */}

        <h2 id="delete-title" className="mt-5 text-2xl font-bold text-center text-slate-900">
          Delete Task?
        </h2>

        {/* Description */}

        <p className="mt-3 text-center text-gray-500">
          Are you sure you want to delete
          <span className="font-bold text-slate-900">
            {" "}{taskTitle}?
          </span>
          {" "}This action cannot be undone.
        </p>

        {/* Action Buttons */}

        <div className="flex gap-4 mt-8">

          <button
            onClick={onClose}
            className="flex-1 py-3 bg-gray-100 rounded-xl font-semibold hover:bg-gray-200 transition cursor-pointer"
          >
            Cancel
          </button>

          <button
            onClick={onConfirm}
            className="flex-1 py-3 bg-red-600 text-white rounded-xl font-semibold hover:bg-red-700 hover:shadow-lg transition-all cursor-pointer"
          >
            Delete Task
          </button>

        </div>

      </div>

    </div>
  );
}