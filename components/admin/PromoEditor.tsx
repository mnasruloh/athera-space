"use client";

import Image from "next/image";
import { RiCloseLine } from "@remixicon/react";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/format";
import type { PromoPost } from "@/lib/content-schema";
import { editorActionClass, EditorShell, MediaUpload } from "./EditorShell";
import { createEditorId } from "./editor-id";
import { inputClass, labelClass, nativePickerClass, openNativePicker, panelClass, smallButtonClass, Status, TextArea, TextField } from "./ui";

function toWibLocal(utc?: string) {
  return utc ? new Date(Date.parse(utc) + 7 * 3_600_000).toISOString().slice(0, 16) : "";
}

function fromWibLocal(local: string) {
  const date = new Date(`${local}:00+07:00`);
  if (!Number.isFinite(date.getTime())) return undefined;
  const utc = date.toISOString();
  return toWibLocal(utc) === local ? utc : undefined;
}

function ScheduleField({ label, value, onChange }: { label: string; value?: string; onChange: (value?: string) => void }) {
  const local = toWibLocal(value);
  const display = local ? `${local.slice(8, 10)}/${local.slice(5, 7)}/${local.slice(2, 4)} ${local.slice(11, 16)}` : "dd/mm/yy --:--";
  return (
    <label className={labelClass}>
      {label}
      <span className={cn(inputClass, "relative flex min-w-0 items-center focus-within:border-espresso focus-within:ring-1 focus-within:ring-espresso")}>
        <span aria-hidden="true" className={cn("pointer-events-none", !local && "text-espresso/55")}>{display}</span>
        <input type="datetime-local" className={`${nativePickerClass} absolute! inset-0 size-full cursor-pointer opacity-0`}
          value={local}
          onClick={(event) => openNativePicker(event.currentTarget)}
          onChange={({ target }) => {
            const utc = target.value ? fromWibLocal(target.value) : undefined;
            if (!target.value || utc) onChange(utc);
          }}
        />
      </span>
    </label>
  );
}

export function PromoEditor({ initial, published, now, version }: {
  initial: PromoPost[]; published: PromoPost[]; now: string; version: number;
}) {
  const [posts, setPosts] = useState(() => initial.map((post) => ({
    ...post, slides: post.slides.filter((slide) => slide.image),
  })));
  const [selected, setSelected] = useState<string | undefined>(initial[0]?.id);
  const index = posts.findIndex((post) => post.id === selected);
  const post = posts[index];
  const live = published.find((entry) => entry.id === selected);
  const status = !live ? null : live.archived ? "Arsip terbit" :
    live.startsAt && live.startsAt > now ? "Terjadwal" : live.endsAt && live.endsAt <= now ? "Berakhir" : null;
  function change(patch: Partial<PromoPost>) {
    setPosts(posts.map((entry) => entry.id === post.id ? { ...entry, ...patch } : entry));
  }

  return (
    <EditorShell section="promo" value={posts} version={version} promoId={selected}
      beforeActions={post && (
        <button type="button"
          className={`${editorActionClass} border border-espresso/25 text-espresso hover:bg-espresso/6`}
          onClick={() => {
            if (!window.confirm(live ? `Hapus ${post.title}? Kartu hilang dari situs setelah perubahan dipublikasikan.` : `Hapus draf ${post.title}?`)) return;
            const next = posts.filter((entry) => entry.id !== post.id);
            setPosts(next);
            setSelected(live ? undefined : next[Math.min(index, next.length - 1)]?.id);
          }}>
          Hapus promo
        </button>
      )}
    >
      <section className={`${panelClass} grid gap-3`}>
        <h2 className="font-display text-[18px] font-semibold lg:text-[20px]">Kartu promo</h2>
        <div className="flex flex-wrap items-center gap-2">
          {posts.map((entry) => (
            <button key={entry.id} type="button" aria-pressed={entry.id === selected}
              className={`${smallButtonClass} aria-pressed:border-espresso aria-pressed:bg-cream`}
              onClick={() => setSelected(entry.id)}>{entry.title || "Promo baru"}{entry.archived ? " · Arsip" : ""}</button>
          ))}
          <Button type="button" size="sm" disabled={posts.length >= 12} onClick={() => {
            const id = createEditorId("promo");
            setPosts([...posts, { id, title: "Promo baru", caption: "", date: "", slides: [] }]);
            setSelected(id);
          }}>Tambah promo</Button>
        </div>
      </section>
      {post && (
        <section key={post.id} className={`${panelClass} grid gap-4`}>
          {(status || (post.archived && !live?.archived)) && (
            <div className="flex flex-wrap items-center gap-2">
              {status && <Status>{status}</Status>}
              {post.archived && !live?.archived && <Status>Siap diarsipkan</Status>}
            </div>
          )}
          <TextField label="Nama promo" value={post.title} maxLength={100} onChange={(event) => change({ title: event.target.value })} />
          <div className="grid gap-2">
            <span className="text-[14px] font-semibold lg:text-[16px]">Foto promo</span>
            {!!post.slides.length && (
              <ul className="grid grid-cols-3 gap-2 sm:grid-cols-4 sm:gap-3 lg:grid-cols-6">
                {post.slides.map((slide, slideIndex) => (
                  <li key={`${slide.image}-${slideIndex}`} className="relative aspect-[4/5] min-w-0 overflow-hidden rounded-xl bg-cream">
                    <Image src={slide.image} alt="" fill sizes="160px" unoptimized={slide.image.startsWith("/media/")} className="object-contain" />
                    <button type="button" aria-label={`Hapus foto ${slideIndex + 1}`}
                      className="absolute top-1 right-1 grid size-8 place-items-center rounded-full bg-espresso text-cream transition hover:bg-espresso/85 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-cream"
                      onClick={() => change({ slides: post.slides.filter((_, i) => i !== slideIndex) })}
                    ><RiCloseLine aria-hidden="true" size={18} /></button>
                  </li>
                ))}
              </ul>
            )}
            <MediaUpload label="Unggah foto" hint="Urutan carousel mengikuti urutan unggahan." multiple remaining={8 - post.slides.length} onUpload={(images) => {
              change({ slides: [...post.slides, ...images.map((image) => ({ image }))] });
            }} />
          </div>
          <TextArea label="Caption" value={post.caption} maxLength={300} onChange={(event) => change({ caption: event.target.value })} />
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            <div className="col-span-2 sm:col-span-1">
              <TextField label="Tanggal pada kartu" placeholder="12 Desember" value={post.date} maxLength={36} onChange={(event) => change({ date: event.target.value })} />
            </div>
            <ScheduleField label="Mulai tayang" value={post.startsAt} onChange={(startsAt) => change({ startsAt })} />
            <ScheduleField label="Selesai tayang" value={post.endsAt} onChange={(endsAt) => change({ endsAt })} />
          </div>
        </section>
      )}
    </EditorShell>
  );
}
