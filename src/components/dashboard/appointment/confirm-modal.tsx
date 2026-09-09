import { ReactNode } from "react";

export default function ConfirmModal({
  isOpen,
  title,
  message,
  onConfirm,
  cancelling,
  onCancel,
}: {
  isOpen: boolean;
  title: string;
  message: ReactNode; // <- change from string to ReactNode
  onConfirm: () => void;
  onCancel: () => void;
  cancelling?: boolean;
}) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center z-50 backdrop-blur-sm bg-black/30">
      <div className="bg-white p-6 rounded-lg shadow-sm w-96">
        <h2 className="text-xl font-bold mb-4">{title}</h2>
        <div className="mb-4">{message}</div>
        <div className="flex justify-end gap-3">
          <button
            onClick={onCancel}
            className="px-4 py-2 bg-gray-300 rounded-md hover:bg-gray-400 font-semibold cursor-pointer"
          >
            No
          </button>
          <button
            onClick={onConfirm}
            disabled={cancelling}
            className="px-4 py-2 bg-emerald-500 text-white rounded-md hover:bg-emerald-600 font-semibold cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {cancelling ? "Cancelling ..." : "Yes, Cancel"}
          </button>
        </div>
      </div>
    </div>
  );
}
