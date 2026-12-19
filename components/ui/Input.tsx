import type {
  ComponentPropsWithRef,
  ReactNode,
  SelectHTMLAttributes,
  TextareaHTMLAttributes,
} from "react";
import { cn } from "@/lib/format";

const fieldBase =
  "w-full rounded-2xl border border-espresso/15 bg-cream-soft px-4 py-3 text-sm text-espresso shadow-[inset_0_1px_0_rgba(255,255,255,0.6)] outline-none transition placeholder:text-espresso/38 focus:border-caramel focus:ring-4 focus:ring-caramel/15 disabled:cursor-not-allowed disabled:opacity-60 aria-[invalid=true]:border-maroon aria-[invalid=true]:ring-maroon/10";

type FieldProps = {
  id: string;
  label: string;
  error?: string;
  hint?: string;
  optional?: boolean;
  className?: string;
  children: ReactNode;
};

export function Field({
  id,
  label,
  error,
  hint,
  optional,
  className,
  children,
}: FieldProps) {
  return (
    <div className={cn("space-y-2", className)}>
      <label
        htmlFor={id}
        className="flex items-center justify-between gap-3 text-sm font-semibold text-espresso"
      >
        <span>{label}</span>
        {optional ? (
          <span className="text-xs font-medium text-espresso/45">
            opsional
          </span>
        ) : null}
      </label>
      {children}
      {error ? (
        <p id={`${id}-error`} role="alert" className="text-xs font-medium text-maroon">
          {error}
        </p>
      ) : hint ? (
        <p id={`${id}-hint`} className="text-xs leading-5 text-espresso/55">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

type InputProps = ComponentPropsWithRef<"input">;

export function Input({ className, ...props }: InputProps) {
  return <input className={cn(fieldBase, className)} {...props} />;
}

type TextareaProps = ComponentPropsWithRef<"textarea"> &
  Pick<TextareaHTMLAttributes<HTMLTextAreaElement>, "rows">;

export function Textarea({ className, ...props }: TextareaProps) {
  return (
    <textarea
      className={cn(fieldBase, "min-h-28 resize-y", className)}
      {...props}
    />
  );
}

type SelectProps = ComponentPropsWithRef<"select"> &
  Pick<SelectHTMLAttributes<HTMLSelectElement>, "children">;

export function Select({ className, children, ...props }: SelectProps) {
  return (
    <select className={cn(fieldBase, "appearance-none pr-10", className)} {...props}>
      {children}
    </select>
  );
}
