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
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 px-4 backdrop-blur-sm">
      <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl">
        <h2 className="text-xl font-bold text-slate-950">{title}</h2>
        <div className="mt-3 text-sm text-slate-600">{message}</div>
        <div className="mt-6 flex justify-end gap-3">
          <button
            onClick={onCancel}
            className="min-h-10 rounded-lg border border-slate-200 px-4 text-sm font-bold text-slate-700 hover:bg-slate-50"
          >
            Keep appointment
          </button>
          <button
            onClick={onConfirm}
            disabled={cancelling}
            className="min-h-10 rounded-lg bg-red-600 px-4 text-sm font-bold text-white hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {cancelling ? "Cancelling ..." : "Yes, Cancel"}
          </button>
        </div>
      </div>
    </div>
  );
}
