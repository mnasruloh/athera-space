"use server";

import { updateTag } from "next/cache";
import { contentSchemas, promoDraftSchema, publishPromoSchema, type ContentEditorState, type ContentKey, type PromoPost } from "@/lib/content-schema";
import { requireAdmin } from "@/lib/server/auth";
import { contentTag, getDraft, saveContent } from "@/lib/server/content";

export async function saveEditor(
  key: ContentKey, previous: ContentEditorState, form: FormData,
): Promise<ContentEditorState> {
  await requireAdmin();
  const error = (message: string) => ({ version: previous.version, message });
  const version = Number(form.get("version"));
  const mode = form.get("mode");
  const raw = form.get("content");
  if (!Object.hasOwn(contentSchemas, key) || !Number.isSafeInteger(version) || version < 0 ||
    typeof raw !== "string" || raw.length > 400_000 || (mode !== "publish" && mode !== "draft")) {
    return error("Data kiriman tidak valid.");
  }
  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    return error("Konten tidak bisa dibaca.");
  }
  const publish = mode === "publish";
  const schema = key === "promo" ? promoDraftSchema : contentSchemas[key];
  const result = schema.safeParse(parsed);
  if (!result.success) {
    const issue = result.error.issues[0];
    return error(`Periksa data pada ${issue.path.join(" › ") || key}. ${issue.message}`);
  }
  const conflict = "Ada perubahan dari halaman lain. Muat ulang untuk mengambil versi terbaru.";
  let nextVersion;
  try {
    let published = publish ? result.data : undefined;
    if (publish && key === "promo") {
      const drafts = result.data as PromoPost[];
      const selectedId = form.get("promoId");
      const selected = drafts.find((post) => post.id === selectedId);
      if (selectedId && !selected) return error("Pilih promo yang mau dipublikasikan.");
      if (selected) {
        const validation = publishPromoSchema.safeParse(selected);
        if (!validation.success) return error(`${selected.title || "Promo baru"}. ${validation.error.issues[0].message}`);
      }
      const current = await getDraft("promo");
      if (current.version !== version) return error(conflict);
      const liveById = new Map(current.published.map((post) => [post.id, post]));
      // Apply card order and removals while keeping the published contents of other cards.
      published = drafts.flatMap((draft) => {
        const live = draft.id === selected?.id ? selected : liveById.get(draft.id);
        return live ? [live] : [];
      });
    }
    nextVersion = await saveContent(key, result.data, version, published);
  } catch {
    return error("Konten gagal disimpan. Cek koneksi database dan coba lagi.");
  }
  if (nextVersion === null) return error(conflict);
  if (publish) updateTag(contentTag(key));
  return { version: nextVersion, message: publish ? "Perubahan dipublikasikan." : "Draf tersimpan.", ok: true };
}
