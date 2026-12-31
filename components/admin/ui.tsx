import type { InputHTMLAttributes, ReactNode, TextareaHTMLAttributes } from "react";
import { cn } from "@/lib/format";

export const inputClass = "min-h-11 w-full rounded-xl border border-espresso/20 bg-white px-3 py-2 text-[14px] text-espresso outline-none placeholder:text-espresso/45 hover:border-espresso/45 focus:border-espresso focus:ring-1 focus:ring-espresso lg:text-[16px]";
export const panelClass = "rounded-[1.5rem] border border-espresso/12 bg-white p-5 sm:p-6";
export const labelClass = "grid min-w-0 gap-1.5 text-[14px] font-semibold lg:text-[16px]";
export const smallButtonClass = "rounded-full border border-espresso/20 px-3 py-2 text-[14px] font-semibold transition hover:bg-cream focus-visible:outline-2 focus-visible:outline-espresso disabled:opacity-40 lg:text-[16px]";
export const mediaDescriptionClass = "grid grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] items-start gap-3 sm:grid-cols-[minmax(0,12rem)_minmax(0,1fr)] sm:gap-4";
export const nativePickerClass = "relative min-w-0 appearance-none [&::-webkit-calendar-picker-indicator]:absolute [&::-webkit-calendar-picker-indicator]:inset-0 [&::-webkit-calendar-picker-indicator]:m-0 [&::-webkit-calendar-picker-indicator]:size-full [&::-webkit-calendar-picker-indicator]:cursor-pointer [&::-webkit-calendar-picker-indicator]:opacity-0";

export function openNativePicker(input: HTMLInputElement) {
  try {
    input.showPicker?.();
  } catch {
    // The native field can still handle the interaction on browsers without showPicker support.
  }
}

export function AdminHeading({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <header className="mb-6">
      <h1 className="font-display text-[24px] font-semibold lg:text-[30px]">{title}</h1>
      {children && <p className="mt-1 text-[16px] text-espresso/75 lg:text-[18px]">{children}</p>}
    </header>
  );
}

export function TextField({ label, className, ...props }: InputHTMLAttributes<HTMLInputElement> & { label: string }) {
  return <label className={labelClass}>{label}<input className={cn(inputClass, className)} {...props} /></label>;
}

export function TextArea({ label, className, ...props }: TextareaHTMLAttributes<HTMLTextAreaElement> & { label: string }) {
  return <label className={labelClass}>{label}<textarea rows={2} className={cn(inputClass, className)} {...props} /></label>;
}

export function GrowingTextArea({ label, className, value, ...props }: TextareaHTMLAttributes<HTMLTextAreaElement> & {
  label: string; value: string;
}) {
  return (
    <label className={cn(labelClass, className)}>
      {label}
      <span className="grid min-w-0 grid-cols-[minmax(0,1fr)]">
        <span aria-hidden="true" className={cn(inputClass, "invisible col-start-1 row-start-1 whitespace-pre-wrap wrap-break-word")}>
          {value}{"\u200b"}
        </span>
        <textarea rows={1} className={cn(inputClass, "col-start-1 row-start-1 min-w-0 resize-none overflow-hidden wrap-break-word")}
          value={value} {...props} />
      </span>
    </label>
  );
}

export function Status({ children }: { children: ReactNode }) {
  return <span className="inline-flex rounded-full bg-cream px-3 py-1 text-[14px] font-medium lg:text-[16px]">{children}</span>;
}

export function move<T>(list: T[], index: number, offset: number) {
  const next = list.slice();
  const destination = index + offset;
  if (destination >= 0 && destination < next.length) [next[destination], next[index]] = [next[index], next[destination]];
  return next;
}

