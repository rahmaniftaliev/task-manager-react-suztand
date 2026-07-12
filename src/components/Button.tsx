import type { ButtonHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "secondary" | "danger" | "ghost";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: Variant;
}

const variantClasses: Record<Variant, string> = {
  primary:
    "bg-[var(--accent)] text-white hover:opacity-90 border border-transparent",
  secondary:
    "bg-transparent text-[var(--text-h)] border border-[var(--border)] hover:bg-[var(--accent-bg)]",
  danger:
    "bg-transparent text-red-500 border border-red-500/40 hover:bg-red-500/10",
  ghost: "bg-transparent text-[var(--text)] border border-transparent hover:bg-[var(--accent-bg)]",
};

const Button = ({
  children,
  variant = "primary",
  className = "",
  ...rest
}: ButtonProps) => {
  return (
    <button
      className={`inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${variantClasses[variant]} ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
};

export default Button;
