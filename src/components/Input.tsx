import type { InputHTMLAttributes } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
}

const Input = ({ label, id, className = "", ...rest }: InputProps) => {
  return (
    <div className="flex flex-1 flex-col gap-1 text-left">
      {label && (
        <label htmlFor={id} className="text-xs font-medium text-[var(--text)]">
          {label}
        </label>
      )}
      <input
        id={id}
        className={`w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-sm text-[var(--text-h)] outline-none placeholder:text-[var(--text)] focus:border-[var(--accent-border)] focus:ring-2 focus:ring-[var(--accent-bg)] ${className}`}
        {...rest}
      />
    </div>
  );
};

export default Input;
