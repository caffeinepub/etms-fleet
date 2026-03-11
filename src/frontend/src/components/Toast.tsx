import { useEffect } from "react";

export interface ToastMessage {
  id: string;
  text: string;
  type: "success" | "error" | "warning" | "info";
}

interface ToastProps {
  messages: ToastMessage[];
  onDismiss: (id: string) => void;
}

const typeStyles = {
  success: "bg-green-700 border-green-500/50",
  error: "bg-red-800 border-red-500/50",
  warning: "bg-orange-700 border-orange-500/50",
  info: "bg-blue-700 border-blue-500/50",
};

function ToastItem({
  msg,
  onDismiss,
}: {
  msg: ToastMessage;
  onDismiss: () => void;
}) {
  useEffect(() => {
    const t = setTimeout(onDismiss, 4000);
    return () => clearTimeout(t);
  }, [onDismiss]);

  return (
    <button
      type="button"
      data-ocid="toast.toast"
      onClick={onDismiss}
      className={`toast-animate flex items-center gap-3 px-5 py-4 rounded-2xl border shadow-2xl cursor-pointer text-white text-sm font-medium max-w-md text-left ${
        typeStyles[msg.type]
      }`}
    >
      <span>{msg.text}</span>
    </button>
  );
}

export default function Toast({ messages, onDismiss }: ToastProps) {
  if (messages.length === 0) return null;
  return (
    <div className="fixed bottom-6 right-6 z-[9999] flex flex-col gap-3">
      {messages.map((msg) => (
        <ToastItem key={msg.id} msg={msg} onDismiss={() => onDismiss(msg.id)} />
      ))}
    </div>
  );
}
