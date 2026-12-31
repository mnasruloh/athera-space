import type {
  ComponentPropsWithRef,
  ReactNode,
  SelectHTMLAttributes,
  TextareaHTMLAttributes,
} from "react";
import { cn } from "@/lib/format";

const fieldBase =
  "w-full rounded-2xl border border-espresso/25 bg-white px-4 py-2 text-[14px] leading-6 text-espresso outline-none transition placeholder:text-espresso/60 hover:border-espresso/55 focus:border-espresso/65 focus:ring-2 focus:ring-espresso/15 disabled:cursor-not-allowed disabled:opacity-60 lg:text-[16px] lg:leading-7";

const fieldNoteClass = "text-[14px] leading-5 lg:text-[16px] lg:leading-6";
const fieldErrorClass = cn(fieldNoteClass, "font-normal text-[#ff0000]");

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
    <div className={cn("space-y-1", className)}>
      <label
        htmlFor={id}
        className="flex items-center justify-between gap-3 text-[14px] font-semibold text-espresso lg:text-[16px]"
      >
        <span>
          {label}
          {optional ? null : (
            <span aria-hidden="true" className={cn(fieldErrorClass, "ml-0.5")}>
              *
            </span>
          )}
        </span>
        {optional ? (
          <span className={cn(fieldNoteClass, "font-medium text-espresso/60")}>
            opsional
          </span>
        ) : null}
      </label>
      {children}
      {error ? (
        <p id={`${id}-error`} role="alert" className={fieldErrorClass}>
          {error}
        </p>
      ) : hint ? (
        <p id={`${id}-hint`} className="text-[14px] leading-5 text-espresso/65 lg:text-[16px] lg:leading-6">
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
      className={cn(fieldBase, "min-h-20 resize-y", className)}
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
