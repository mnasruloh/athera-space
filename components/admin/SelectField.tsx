"use client";

import { RiArrowDownSLine, RiCheckLine } from "@remixicon/react";
import { useEffect, useId, useRef, useState } from "react";
import { cn } from "@/lib/format";
import { labelClass } from "./ui";

type Option = { value: string; label: string };

export function SelectField({ label, value, options, onChange }: {
  label: string;
  value: string;
  options: Option[];
  onChange: (value: string) => void;
}) {
  const id = useId();
  const [expanded, setExpanded] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const list = useRef<HTMLDivElement>(null);
  const selectedIndex = options.findIndex((option) => option.value === value);

  useEffect(() => {
    if (!expanded) return;
    const panel = list.current;
    const option = panel?.querySelector<HTMLButtonElement>('[aria-selected="true"]') ?? panel?.querySelector("button");
    if (option && panel) {
      option.focus({ preventScroll: true });
      if (option.offsetTop + option.offsetHeight > panel.clientHeight) panel.scrollTop = option.offsetTop;
    }
    function closeOutside(event: PointerEvent) {
      if (event.target instanceof Node && !root.current?.contains(event.target)) setExpanded(false);
    }
    document.addEventListener("pointerdown", closeOutside);
    return () => document.removeEventListener("pointerdown", closeOutside);
  }, [expanded]);

  function closeAndFocus() {
    setExpanded(false);
    trigger.current?.focus();
  }

  return (
    <div
      ref={root}
      className={cn(labelClass, "relative", expanded && "z-20")}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setExpanded(false);
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape" && expanded) {
          event.preventDefault();
          closeAndFocus();
        }
      }}
    >
      <span id={`${id}-label`}>{label}</span>
      <button
        ref={trigger}
        type="button"
        aria-labelledby={`${id}-label ${id}-value`}
        aria-haspopup="listbox"
        aria-expanded={expanded}
        aria-controls={expanded ? `${id}-list` : undefined}
        disabled={!options.length}
        className={cn(
          "flex min-h-11 w-full min-w-0 items-center justify-between gap-2 rounded-full border border-espresso/20 px-4 py-2 text-left transition focus-visible:outline-2 focus-visible:outline-espresso",
          expanded ? "bg-espresso text-cream" : "bg-white text-espresso hover:bg-cream",
        )}
        onClick={() => setExpanded((open) => !open)}
        onKeyDown={(event) => {
          if (event.key === "ArrowDown" || event.key === "ArrowUp") {
            event.preventDefault();
            setExpanded(true);
          }
        }}
      >
        <span id={`${id}-value`} className="min-w-0 truncate">{options[selectedIndex]?.label ?? "Pilih opsi"}</span>
        <RiArrowDownSLine aria-hidden="true" className={cn("size-4 shrink-0 transition-transform", expanded && "rotate-180")} />
      </button>
      {expanded && (
        <div className="absolute inset-x-0 top-full mt-3 rounded-[1.5rem] border border-espresso/10 bg-white p-2 shadow-soft">
          <span aria-hidden="true" className="absolute -top-1.5 right-5 size-3 rotate-45 rounded-[2px] border-t border-l border-espresso/10 bg-white" />
          <div
            ref={list}
            id={`${id}-list`}
            role="listbox"
            aria-labelledby={`${id}-label`}
            className="relative grid max-h-60 gap-0.5 overflow-y-auto rounded-xl"
            onKeyDown={(event) => {
              const buttons = Array.from(event.currentTarget.querySelectorAll("button"));
              const index = buttons.indexOf(document.activeElement as HTMLButtonElement);
              const target = event.key === "ArrowDown" ? Math.min(index + 1, buttons.length - 1)
                : event.key === "ArrowUp" ? Math.max(index - 1, 0)
                : event.key === "Home" ? 0 : event.key === "End" ? buttons.length - 1 : -1;
              if (target >= 0) {
                event.preventDefault();
                buttons[target]?.focus();
              }
            }}
          >
            {options.map((option) => {
              const selected = option.value === value;
              return (
                <button
                  key={option.value}
                  type="button"
                  role="option"
                  tabIndex={-1}
                  aria-selected={selected}
                  className={cn("flex items-center justify-between gap-2 rounded-xl px-3 py-2.5 text-left text-espresso/80 hover:bg-cream focus-visible:bg-cream focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-espresso", selected && "bg-cream text-espresso")}
                  onClick={() => { if (!selected) onChange(option.value); closeAndFocus(); }}
                >
                  <span className="min-w-0 break-words">{option.label}</span>
                  {selected && <RiCheckLine aria-hidden="true" className="size-4 shrink-0" />}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
