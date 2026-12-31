import { Suspense } from "react";
import { MenuEditor } from "@/components/admin/MenuEditor";
import { AdminHeading } from "@/components/admin/ui";
import { requireAdmin } from "@/lib/server/auth";
import { getDraft } from "@/lib/server/content";

async function MenuContent() {
  await requireAdmin();
  const { value, version } = await getDraft("menu");
  return <MenuEditor initial={value} version={version} />;
}

export default function EditMenuPage() {
  return (
    <>
      <AdminHeading title="Menu">Kelola kategori, nama, foto, deskripsi, harga, hingga status ketersediaan menu.</AdminHeading>
      <Suspense fallback={<p role="status">Memuat editor menu…</p>}>
        <MenuContent />
      </Suspense>
    </>
  );
}
