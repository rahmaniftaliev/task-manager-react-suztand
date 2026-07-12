import type { ReactNode } from "react";

interface ModalProps {
  open: boolean;
  title?: string;
  children: ReactNode;
  onClose: () => void;
}

const Modal = ({ open, title, children, onClose }: ModalProps) => {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-sm rounded-xl border border-[var(--border)] bg-[var(--bg)] p-5 text-left shadow-[var(--shadow)]"
        onClick={(e) => e.stopPropagation()}
      >
        {title && (
          <h2 className="!m-0 !mb-3 !text-lg text-[var(--text-h)]">{title}</h2>
        )}
        {children}
      </div>
    </div>
  );
};

export default Modal;
