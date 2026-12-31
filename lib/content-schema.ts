import { z } from "zod";

const id = z.string().min(1).max(80).regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
const text = (max: number) => z.string().trim().min(1).max(max);
const price = z.number().int().min(0).max(100_000_000);
export const uploadedImagePattern = /^[a-f0-9-]{36}\.(?:jpg|png|webp)$/;
const image = z.string().regex(
  /^\/(?:images\/(?:menu|promo|rooms)\/[a-z0-9-]+|media\/[a-f0-9-]{36})\.(?:jpg|png|webp)$/,
);

const item = z.object({
  id,
  name: text(100),
  description: z.string().trim().max(300),
  price: price.optional(),
  prices: z.object({ M: price, L: price }).optional(),
  image: image.optional(),
  bestSeller: z.boolean().optional(),
  available: z.boolean().optional(),
  archived: z.boolean().optional(),
}).refine((value) => (value.price !== undefined) !== Boolean(value.prices), {
  path: ["price"],
  message: "Isi harga tunggal atau kedua harga M/L.",
});

const category = z.object({
  id,
  name: text(70),
  archived: z.boolean().optional(),
  items: z.array(item).max(250),
});

const menuGroup = <T extends "food" | "drink">(group: T) => z.object({
  id: z.literal(group),
  label: z.literal(group === "food" ? "Food" : "Drink"),
  note: z.string().trim().max(200).optional(),
  categories: z.array(category).max(30),
});

export const menuSchema = z.tuple([menuGroup("food"), menuGroup("drink")]).superRefine((groups, ctx) => {
  const anchors = new Set(["food", "drink", "daftar-menu", "promo", "promo-title", "konten"]);
  const items = new Set<string>();
  for (const [g, group] of groups.entries()) {
    if (!group.categories.some((entry) => !entry.archived)) {
      ctx.addIssue({ code: "custom", path: [g, "categories"], message: "Sisakan satu kategori aktif." });
    }
    for (const [c, entry] of group.categories.entries()) {
      if (anchors.has(entry.id)) ctx.addIssue({ code: "custom", path: [g, "categories", c, "id"], message: "ID kategori sudah dipakai." });
      anchors.add(entry.id);
      for (const [i, row] of entry.items.entries()) {
        if (items.has(row.id)) ctx.addIssue({ code: "custom", path: [g, "categories", c, "items", i, "id"], message: "ID item sudah dipakai." });
        items.add(row.id);
      }
    }
  }
});

const schedule = z.iso.datetime();
const promoDraft = z.object({
  id,
  title: z.string().trim().max(100),
  caption: z.string().trim().max(300),
  date: z.string().trim().max(36),
  startsAt: schedule.optional(),
  endsAt: schedule.optional(),
  archived: z.boolean().optional(),
  slides: z.array(z.object({
    image: z.union([image, z.literal("")]), title: text(80).optional(), alt: z.string().trim().max(250).optional(),
  })).max(8),
});

export const promoDraftSchema = z.array(promoDraft).max(12).refine(
  (posts) => new Set(posts.map(({ id }) => id)).size === posts.length, "ID promo sudah dipakai.",
);

function checkPromoForPublication(post: z.infer<typeof promoDraft>, ctx: z.RefinementCtx, path: number[] = []) {
  if (post.archived) return;
  if (!post.title) {
    ctx.addIssue({ code: "custom", path: [...path, "title"], message: "Isi nama promo." });
  }
  if (!post.caption || !post.date) {
    ctx.addIssue({ code: "custom", path: [...path, "caption"], message: "Isi caption dan tanggal pada kartu promo." });
  }
  if (!post.slides.length || post.slides.some((slide) => !slide.image)) {
    ctx.addIssue({ code: "custom", path: [...path, "slides"], message: "Unggah minimal satu foto promo." });
  }
  if (post.startsAt && post.endsAt && post.startsAt >= post.endsAt) {
    ctx.addIssue({ code: "custom", path: [...path, "endsAt"], message: "Selesai tayang harus setelah mulai tayang." });
  }
}

export const publishPromoSchema = promoDraft.superRefine((post, ctx) => checkPromoForPublication(post, ctx));
export const promoSchema = promoDraftSchema.superRefine((posts, ctx) => {
  posts.forEach((post, index) => checkPromoForPublication(post, ctx, [index]));
});

const time = z.string().regex(/^(?:[01]\d|2[0-3]):[0-5]\d$/);
export const homepageSchema = z.object({
  hours: z.object({ opens: time, closes: time }).refine(({ opens, closes }) => opens < closes || (closes === "00:00" && opens !== "00:00"), {
    path: ["closes"], message: "Jam tutup harus setelah jam buka. Pilih 00:00 jika tutup tengah malam.",
  }),
  foodFeature: id,
  drinkFeature: id,
  rooms: z.array(z.object({ id, label: text(60), caption: text(240), image, alt: text(250) })).length(4),
});

export const contentSchemas = { menu: menuSchema, promo: promoSchema, beranda: homepageSchema };
export type ContentKey = keyof typeof contentSchemas;
export type Content = { [K in ContentKey]: z.infer<(typeof contentSchemas)[K]> };
export type PromoPost = Content["promo"][number];
export type HomepageContent = Content["beranda"];
export type MenuContent = Content["menu"];
export type ContentEditorState = { message: string; version?: number; ok?: boolean };

export function visiblePromos(posts: PromoPost[], now: string) {
  return posts.filter((post) =>
    !post.archived && (!post.startsAt || post.startsAt <= now) && (!post.endsAt || post.endsAt > now),
  );
}
