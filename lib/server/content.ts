import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { homepageContent } from "@/data/homepage";
import { menuGroups } from "@/data/menu";
import { promoPosts } from "@/data/promo";
import { contentSchemas, promoDraftSchema, type Content, type ContentKey } from "@/lib/content-schema";
import { database } from "./database";

const defaults: Record<ContentKey, unknown> = { menu: menuGroups, promo: promoPosts, beranda: homepageContent };
const table = "athera_content";

function parse<K extends ContentKey>(key: K, value: unknown): Content[K] {
  return contentSchemas[key].parse(value) as Content[K];
}

export function contentTag(key: ContentKey) {
  return `athera-content-${key}`;
}

async function getRow(key: ContentKey) {
  const client = database();
  if (!client) return null;
  const { data, error } = await client.from(table).select("draft,published,version").eq("key", key).maybeSingle();
  if (error) throw Error("Data dashboard gagal dimuat.");
  return data;
}

export async function getPublished<K extends ContentKey>(key: K): Promise<Content[K]> {
  "use cache";
  cacheTag(contentTag(key));
  // Keep published content in the prefetched app shell so menu anchors are present on navigation.
  cacheLife({ stale: 300, revalidate: 60, expire: 3600 });
  try {
    const row = await getRow(key);
    return parse(key, row?.published ?? defaults[key]);
  } catch {
    console.error(`Konten terbit ${key} gagal dimuat. Menampilkan data awal.`);
    return parse(key, defaults[key]);
  }
}

export async function getDraft<K extends ContentKey>(key: K) {
  const row = await getRow(key);
  const draft = row?.draft ?? defaults[key];
  return {
    value: key === "promo" ? promoDraftSchema.parse(draft) as Content[K] : parse(key, draft),
    published: parse(key, row?.published ?? defaults[key]),
    version: typeof row?.version === "number" ? row.version : 0,
  };
}

export async function saveContent(key: ContentKey, value: Content[ContentKey], version: number, published?: Content[ContentKey]) {
  const client = database();
  if (!client) throw Error("Database dashboard belum tersedia.");
  const updated = { draft: value, version: version + 1, updated_at: new Date().toISOString() };

  if (version === 0) {
    const { error } = await client.from(table).insert({
      key, ...updated, published: published ?? parse(key, defaults[key]),
    });
    if (error?.code === "23505") return null;
    if (error) throw Error("Konten gagal disimpan.");
    return updated.version;
  }

  const { data, error } = await client.from(table)
    .update(published === undefined ? updated : { ...updated, published })
    .eq("key", key).eq("version", version).select("version").maybeSingle();
  if (error) throw Error("Konten gagal disimpan.");
  return data ? updated.version : null;
}

export function publicMenu(groups: Content["menu"]) {
  return groups.map((group) => ({
    ...group,
    categories: group.categories.filter((category) => !category.archived).map((category) => ({
      ...category,
      items: category.items.filter((item) => !item.archived),
    })),
  }));
}
