import type { ButtonHTMLAttributes, ReactNode } from "react";
import { Link } from "react-router-dom";

// Small, reusable building blocks so the pages stay readable and the
// styling stays consistent. Everything uses the brand tokens from
// tailwind.config.ts (paper, ink, rust, …).

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-content px-5 sm:px-8 ${className}`}>{children}</div>;
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <div className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-rust">{children}</div>
  );
}

type ButtonVariant = "primary" | "dark" | "ghost" | "outline";

const buttonStyles: Record<ButtonVariant, string> = {
  primary: "bg-rust text-cream hover:bg-rust/90",
  dark: "bg-ink text-cream hover:bg-ink/90",
  ghost: "bg-transparent text-ink hover:bg-ink/5",
  outline: "border border-ink/25 bg-transparent text-ink hover:bg-ink/5",
};

export function Button({
  variant = "primary",
  className = "",
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: ButtonVariant }) {
  return (
    <button
      className={`inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-50 ${buttonStyles[variant]} ${className}`}
      {...props}
    />
  );
}

export function LinkButton({
  to,
  variant = "primary",
  className = "",
  children,
}: {
  to: string;
  variant?: ButtonVariant;
  className?: string;
  children: ReactNode;
}) {
  return (
    <Link
      to={to}
      className={`inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition ${buttonStyles[variant]} ${className}`}
    >
      {children}
    </Link>
  );
}

export function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`rounded-2xl border border-sand bg-cream/60 p-6 ${className}`}>{children}</div>
  );
}

export function Tag({ children, color }: { children: ReactNode; color?: string }) {
  return (
    <span
      className="inline-block rounded-full px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide"
      style={{ backgroundColor: color ? `${color}1a` : "#01012610", color: color ?? "#010126" }}
    >
      {children}
    </span>
  );
}

export function Field({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-semibold text-ink/80">{label}</span>
      {children}
    </label>
  );
}

export function TextInput(props: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className="w-full rounded-lg border border-sand bg-cream px-3.5 py-2.5 text-sm text-ink outline-none focus:border-rust focus:ring-2 focus:ring-rust/20"
      {...props}
    />
  );
}
