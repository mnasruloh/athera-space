import { uploadedImagePattern, visiblePromos } from "@/lib/content-schema";
import { getAdmin } from "@/lib/server/auth";
import { getPublished, publicMenu } from "@/lib/server/content";
import { database } from "@/lib/server/database";

async function isPublished(path: string) {
  const [menu, posts, homepage] = await Promise.all([
    getPublished("menu"), getPublished("promo"), getPublished("beranda"),
  ]);
  return homepage.rooms.some((room) => room.image === path)
    || visiblePromos(posts, new Date().toISOString()).some((post) => post.slides.some((slide) => slide.image === path))
    || publicMenu(menu).some((group) => group.categories.some((category) => category.items.some((item) => item.image === path)));
}

export async function GET(_request: Request, { params }: { params: Promise<{ file: string }> }) {
  const { file } = await params;
  const client = database();
  if (!client || !uploadedImagePattern.test(file)) return new Response(null, { status: 404 });
  if (!(await isPublished(`/media/${file}`)) && !(await getAdmin())) return new Response(null, { status: 404 });

  const { data, error } = await client.storage.from("athera-media").download(file);
  if (error || !data) return new Response(null, { status: 404 });
  const contentType = file.endsWith(".jpg") ? "image/jpeg" : file.endsWith(".png") ? "image/png" : "image/webp";
  return new Response(data, {
    headers: { "Content-Type": contentType, "X-Content-Type-Options": "nosniff", "Cache-Control": "private, no-store" },
  });
}
