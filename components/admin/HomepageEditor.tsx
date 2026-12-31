"use client";

import { useState } from "react";
import { RiTimeLine } from "@remixicon/react";
import { cn } from "@/lib/format";
import type { HomepageContent } from "@/lib/content-schema";
import { EditorShell, MediaField } from "./EditorShell";
import { SelectField } from "./SelectField";
import { GrowingTextArea, inputClass, labelClass, nativePickerClass, openNativePicker, panelClass, TextArea, TextField } from "./ui";

type FeatureOption = { id: string; name: string };

function featureOptions(items: FeatureOption[], selected: string) {
  const options = items.map(({ id, name }) => ({ value: id, label: name }));
  if (!items.some(({ id }) => id === selected)) options.unshift({ value: selected, label: "Pilihan sebelumnya" });
  return options;
}

function TimeField({ label, value, onChange }: { label: string; value: string; onChange: (value: string) => void }) {
  return (
    <label className={labelClass}>
      {label}
      <span className="relative block min-w-0">
        <input
          type="time"
          className={cn(inputClass, nativePickerClass, "pr-8 text-left [&::-webkit-date-and-time-value]:text-left")}
          value={value}
          onClick={(event) => openNativePicker(event.currentTarget)}
          onChange={(event) => onChange(event.target.value)}
        />
        <RiTimeLine aria-hidden="true" className="pointer-events-none absolute top-1/2 right-2.5 size-4 -translate-y-1/2 text-espresso/75" />
      </span>
    </label>
  );
}

export function HomepageEditor({ initial, version, food, drink }: {
  initial: HomepageContent; version: number; food: FeatureOption[]; drink: FeatureOption[];
}) {
  const [home, setHome] = useState(initial);
  function change(patch: Partial<HomepageContent>) {
    setHome((value) => ({ ...value, ...patch }));
  }

  return (
    <EditorShell section="beranda" value={home} version={version}>
      <section className={`${panelClass} grid gap-4`}>
        <h2 className="font-display text-[18px] font-semibold lg:text-[20px]">Jam operasional</h2>
        <div className="grid grid-cols-2 gap-3">
          <TimeField label="Jam buka" value={home.hours.opens} onChange={(opens) => change({ hours: { ...home.hours, opens } })} />
          <TimeField label="Jam tutup" value={home.hours.closes} onChange={(closes) => change({ hours: { ...home.hours, closes } })} />
        </div>
      </section>
      <section className={`${panelClass} grid gap-4`}>
        <h2 className="font-display text-[18px] font-semibold lg:text-[20px]">Foto sampel menu</h2>
        <div className="grid gap-[7px] lg:grid-cols-2 lg:gap-3">
          <SelectField label="Food" value={home.foodFeature} onChange={(foodFeature) => change({ foodFeature })} options={featureOptions(food, home.foodFeature)} />
          <SelectField label="Drink" value={home.drinkFeature} onChange={(drinkFeature) => change({ drinkFeature })} options={featureOptions(drink, home.drinkFeature)} />
        </div>
      </section>
      <section className={`${panelClass} grid gap-3`}>
        <h2 className="font-display text-[18px] font-semibold lg:text-[20px]">View ruangan</h2>
        {home.rooms.map((room) => {
          function changeRoom(patch: Partial<typeof room>) {
            setHome((value) => ({ ...value, rooms: value.rooms.map((entry) => entry.id === room.id ? { ...entry, ...patch } : entry) }));
          }
          return (
            <details key={room.id} className="rounded-xl border border-espresso/12">
              <summary className="cursor-pointer p-3 text-[14px] font-semibold lg:text-[16px]">{room.label}</summary>
              <div className="grid gap-3 border-t border-espresso/10 p-3">
                <TextField label="Nama ruangan" value={room.label} maxLength={60} onChange={(event) => changeRoom({ label: event.target.value })} />
                <div className="grid items-start gap-3 lg:grid-cols-[minmax(0,12rem)_minmax(0,1fr)] lg:gap-4">
                  <MediaField label="Foto ruangan" image={room.image} onChange={(image) => changeRoom({ image, alt: room.label.trim() || room.alt })} />
                  <GrowingTextArea label="Caption" className="lg:hidden" value={room.caption} maxLength={240} onChange={(event) => changeRoom({ caption: event.target.value })} />
                  <div className="hidden lg:block">
                    <TextArea label="Caption" className="min-w-0" rows={4} value={room.caption} maxLength={240} onChange={(event) => changeRoom({ caption: event.target.value })} />
                  </div>
                </div>
              </div>
            </details>
          );
        })}
      </section>
    </EditorShell>
  );
}
