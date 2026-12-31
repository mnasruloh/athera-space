"use client";

import { RiArrowDownLine, RiArrowUpLine, RiDeleteBinLine } from "@remixicon/react";
import { useState } from "react";
import { Button, buttonStyles } from "@/components/ui/Button";
import { cn } from "@/lib/format";
import type { MenuContent } from "@/lib/content-schema";
import { EditorShell, MediaField } from "./EditorShell";
import { createEditorId } from "./editor-id";
import { SelectField } from "./SelectField";
import { GrowingTextArea, mediaDescriptionClass, move, panelClass, TextArea, TextField } from "./ui";

type Category = MenuContent[number]["categories"][number];
type Item = Category["items"][number];
const rowActionClass = "grid size-9 place-items-center rounded-full text-espresso/80 transition hover:bg-cream focus-visible:outline-2 focus-visible:outline-espresso disabled:opacity-35";

function rupiahDigits(value?: number) {
  return typeof value === "number" && Number.isFinite(value) ? value.toLocaleString("id-ID") : "";
}

function PriceField({ label, value, onChange }: { label: string; value?: number; onChange: (value: number | undefined) => void }) {
  const [typed, setTyped] = useState<string | null>(null);
  const invalid = typed !== null && Number.isNaN(value);
  return (
    <div className="min-w-0">
      <TextField
        label={label}
        type="text"
        inputMode="numeric"
        maxLength={13}
        placeholder="Contoh 16.000"
        value={typed ?? rupiahDigits(value)}
        aria-invalid={invalid || undefined}
        onChange={({ target }) => {
          const input = target.value.trim();
          setTyped(input);
          if (!input) onChange(undefined);
          else if (/^(?:\d+|\d{1,3}(?:\.\d{3})+)$/.test(input)) onChange(Number(input.replaceAll(".", "")));
          else onChange(Number.NaN);
        }}
        onBlur={() => { if (!invalid) setTyped(null); }}
      />
      {invalid && <p className="mt-1 text-[14px] font-medium lg:text-[16px]">Ketik seperti 16000 atau 16.000.</p>}
    </div>
  );
}

function MenuRow({ item, index, length, initiallyOpen, onChange, onMove, onDelete }: {
  item: Item; index: number; length: number; onChange: (item: Item) => void; onMove: (offset: number) => void; onDelete: () => void;
  initiallyOpen: boolean;
}) {
  const [open, setOpen] = useState(initiallyOpen);
  const priceLabel = (value?: number) => rupiahDigits(value) ? `Rp${rupiahDigits(value)}` : "—";
  return (
    <div className="relative rounded-xl border border-espresso/12 bg-white">
      <details open={open} onToggle={(event) => setOpen(event.currentTarget.open)}>
        <summary className={cn(
          "min-h-12 cursor-pointer rounded-xl px-3 py-3 text-[14px] font-semibold wrap-break-word focus-visible:outline-2 focus-visible:outline-espresso lg:text-[16px]",
          !open && "pr-32",
        )}>
          {item.name || "Item baru"} · {item.prices ? `${priceLabel(item.prices.M)} / ${priceLabel(item.prices.L)}` : priceLabel(item.price)}
          {item.archived ? " · Arsip" : item.available === false ? " · Habis" : ""}
        </summary>
        {open && (
          <div className="grid gap-4 border-t border-espresso/10 p-3 sm:p-4">
            <TextField label="Nama item" value={item.name} maxLength={100} onChange={(event) => onChange({ ...item, name: event.target.value })} />
            <div className={mediaDescriptionClass}>
              <MediaField label="Foto item" image={item.image} onChange={(image) => onChange({ ...item, image })} />
              <TextArea label="Deskripsi" className="min-w-0" rows={4} value={item.description} maxLength={300} onChange={(event) => onChange({ ...item, description: event.target.value })} />
            </div>
            <div className="grid items-start gap-3 md:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)_minmax(0,1fr)]">
              <SelectField label="Jenis harga" value={item.prices ? "size" : "single"}
                options={[{ value: "single", label: "Harga tunggal" }, { value: "size", label: "Ukuran M/L" }]}
                onChange={(kind) => {
                  const value = item.price ?? item.prices?.M;
                  onChange(kind === "size" ? { ...item, price: undefined, prices: { M: value ?? Number.NaN, L: value ?? Number.NaN } } : { ...item, price: value, prices: undefined });
                }}
              />
              {item.prices ? (
                <div className="grid grid-cols-2 gap-2">
                  {(["M", "L"] as const).map((size) => (
                    <PriceField key={size} label={`Harga ${size} (Rp)`} value={item.prices?.[size]} onChange={(value) => {
                      if (item.prices) onChange({ ...item, prices: { ...item.prices, [size]: value ?? Number.NaN } });
                    }} />
                  ))}
                </div>
              ) : (
                <PriceField label="Harga (Rp)" value={item.price} onChange={(price) => onChange({ ...item, price })} />
              )}
              <SelectField label="Ketersediaan" value={item.available === false ? "sold-out" : "available"}
                options={[{ value: "available", label: "Tersedia" }, { value: "sold-out", label: "Habis" }]}
                onChange={(availability) => onChange({ ...item, available: availability === "available" })}
              />
            </div>
          </div>
        )}
      </details>
      {!open && (
        <div className="absolute top-1/2 right-2 flex -translate-y-1/2 gap-0.5">
          <button type="button" className={rowActionClass} disabled={index === 0}
            aria-label={`Naikkan ${item.name}`} title="Naikkan" onClick={() => onMove(-1)}>
            <RiArrowUpLine aria-hidden="true" size={19} />
          </button>
          <button type="button" className={rowActionClass} disabled={index === length - 1}
            aria-label={`Turunkan ${item.name}`} title="Turunkan" onClick={() => onMove(1)}>
            <RiArrowDownLine aria-hidden="true" size={19} />
          </button>
          <button type="button" className={rowActionClass} aria-label={`Hapus ${item.name}`} title="Hapus" onClick={() => {
            if (window.confirm(`Hapus ${item.name}? Item hilang dari situs setelah perubahan dipublikasikan.`)) onDelete();
          }}>
            <RiDeleteBinLine aria-hidden="true" size={18} />
          </button>
        </div>
      )}
    </div>
  );
}

export function MenuEditor({ initial, version }: { initial: MenuContent; version: number }) {
  const [menu, setMenu] = useState(initial);
  const [groupIndex, setGroupIndex] = useState<0 | 1>(0);
  const [categoryId, setCategoryId] = useState("");
  const [newItemId, setNewItemId] = useState("");
  const [categoryName, setCategoryName] = useState<string | null>(null);
  const group = menu[groupIndex];
  const categoryIndex = Math.max(0, group.categories.findIndex(({ id }) => id === categoryId));
  const category = group.categories[categoryIndex];
  const lastActiveCategory = category && !category.archived && group.categories.filter((entry) => !entry.archived).length <= 1;
  function updateGroup(patch: Partial<Pick<MenuContent[number], "categories" | "note">>) {
    setMenu(([food, drink]) => groupIndex === 0 ? [{ ...food, ...patch }, drink] : [food, { ...drink, ...patch }]);
  }
  function updateCategories(categories: Category[]) {
    updateGroup({ categories });
  }
  function updateCategory(updated: Category) {
    updateCategories(group.categories.map((entry, index) => index === categoryIndex ? updated : entry));
  }
  function addCategory() {
    const name = categoryName?.trim();
    if (!name) return;
    const id = createEditorId("kategori");
    updateCategories([...group.categories, { id, name, items: [] }]);
    setCategoryId(id);
    setCategoryName(null);
  }

  return (
    <EditorShell section="menu" value={menu} version={version}>
      <section className={`${panelClass} grid gap-4`}>
        <div className="flex flex-wrap items-center gap-2" aria-label="Kelompok menu">
          {menu.map(({ id, label }, index) => (
            <button key={id} type="button" aria-pressed={index === groupIndex}
              className={buttonStyles({ size: "sm", variant: index === groupIndex ? "primary" : "outline" })}
              onClick={() => { setGroupIndex(index === 0 ? 0 : 1); setCategoryId(""); setCategoryName(null); }}>{label}</button>
          ))}
        </div>
        <div className="hidden lg:block">
          <TextField label="Deskripsi" maxLength={200} value={group.note ?? ""} onChange={(event) => updateGroup({ note: event.target.value })} />
        </div>
        <GrowingTextArea label="Deskripsi" className="lg:hidden" maxLength={200} value={group.note ?? ""}
          onChange={(event) => updateGroup({ note: event.target.value })} />
        <div className="flex flex-wrap items-end gap-3">
          <div className="min-w-40 flex-1">
            <SelectField label="Kategori" value={category?.id ?? ""} onChange={setCategoryId}
              options={group.categories.map((entry) => ({ value: entry.id, label: entry.archived ? `${entry.name} · Arsip` : entry.name }))}
            />
          </div>
          {category && <Button type="button" variant="outline" disabled={lastActiveCategory} onClick={() => {
            if (!window.confirm(`Hapus kategori ${category.name} beserta itemnya? Perubahan tampil di situs setelah dipublikasikan.`)) return;
            const next = group.categories.filter((entry) => entry.id !== category.id);
            updateCategories(next);
            setCategoryId(next[Math.min(categoryIndex, next.length - 1)]?.id ?? "");
          }}>Hapus kategori</Button>}
          <Button type="button" aria-expanded={categoryName !== null} aria-controls={categoryName !== null ? "new-menu-category" : undefined}
            disabled={group.categories.length >= 30} onClick={() => setCategoryName((current) => current === null ? "" : null)}>
            Tambah kategori
          </Button>
        </div>
        {categoryName !== null && (
          <div id="new-menu-category" className="grid items-end gap-3 sm:grid-cols-[minmax(0,1fr)_auto]">
            <TextField label="Nama kategori baru" value={categoryName} maxLength={70}
              onChange={(event) => setCategoryName(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter") { event.preventDefault(); addCategory(); }
              }}
            />
            <Button type="button" variant="outline" disabled={!categoryName.trim()} onClick={addCategory}>Buat kategori</Button>
          </div>
        )}
        {lastActiveCategory && <p className="text-[14px] text-espresso/75 lg:text-[16px]">Sisakan minimal satu kategori aktif untuk {group.label}.</p>}
      </section>
      {category && (
        <section className={cn(panelClass, "grid gap-3")}>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-display text-[18px] font-semibold lg:text-[20px]">Item {category.name}</h2>
            <Button type="button" size="sm" variant="outline" className="py-1.5!" disabled={category.items.length >= 250} onClick={() => {
              const id = createEditorId("item");
              updateCategory({ ...category, items: [{ id, name: "Item baru", description: "" }, ...category.items] });
              setNewItemId(id);
            }}>Tambah item</Button>
          </div>
          {category.items.map((item, index) => (
            <MenuRow key={item.id} item={item} index={index} length={category.items.length} initiallyOpen={item.id === newItemId}
              onChange={(updated) => updateCategory({ ...category, items: category.items.map((entry) => entry.id === item.id ? updated : entry) })}
              onDelete={() => updateCategory({ ...category, items: category.items.filter((entry) => entry.id !== item.id) })}
              onMove={(offset) => updateCategory({ ...category, items: move(category.items, index, offset) })} />
          ))}
          {!category.items.length && <p className="text-[14px] text-espresso/75 lg:text-[16px]">Kategori ini belum punya item.</p>}
        </section>
      )}
    </EditorShell>
  );
}
