"use server";

import { randomUUID } from "node:crypto";
import { requireAdmin } from "@/lib/server/auth";
import { database } from "@/lib/server/database";

export async function uploadMedia(form: FormData): Promise<{ image?: string; error?: string }> {
  await requireAdmin();
  const file = form.get("image");
  if (!(file instanceof File) || file.size === 0 || file.size > 3_000_000) {
    return { error: "Pilih gambar dengan ukuran maksimal 3 MB." };
  }
  const client = database();
  if (!client) return { error: "Penyimpanan foto belum tersedia." };
  const bytes = Buffer.from(await file.arrayBuffer());
  const format =
    bytes.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10])) ? ["png", "image/png"] :
    bytes[0] === 255 && bytes[1] === 216 && bytes[2] === 255 ? ["jpg", "image/jpeg"] :
    bytes.toString("ascii", 0, 4) === "RIFF" && bytes.toString("ascii", 8, 12) === "WEBP" ? ["webp", "image/webp"] : null;
  if (!format) return { error: "Gunakan file JPG, PNG, atau WebP." };

  const [extension, contentType] = format;
  const name = `${randomUUID()}.${extension}`;
  const { error } = await client.storage.from("athera-media").upload(name, bytes, { contentType });
  if (error) return { error: "Foto gagal diunggah. Coba lagi." };
  return { image: `/media/${name}` };
}
