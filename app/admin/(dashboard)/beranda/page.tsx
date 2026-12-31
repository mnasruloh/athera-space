import { Suspense } from "react";
import { HomepageEditor } from "@/components/admin/HomepageEditor";
import { AdminHeading } from "@/components/admin/ui";
import { requireAdmin } from "@/lib/server/auth";
import { getDraft, getPublished, publicMenu } from "@/lib/server/content";

async function HomepageContent() {
  await requireAdmin();
  const [{ value, version }, published] = await Promise.all([getDraft("beranda"), getPublished("menu")]);
  const [food, drink] = publicMenu(published).map((group) => group.categories
    .flatMap((category) => category.items)
    .filter((item) => item.image && item.available !== false)
    .map(({ id, name }) => ({ id, name })));
  return <HomepageEditor initial={value} version={version} food={food} drink={drink} />;
}

export default function EditHomepage() {
  return (
    <>
      <AdminHeading title="Beranda">Edit jam operasional, foto sampel menu, dan view ruangan.</AdminHeading>
      <Suspense fallback={<p role="status">Memuat editor beranda…</p>}>
        <HomepageContent />
      </Suspense>
    </>
  );
}
