import { PromoEditor } from "@/components/admin/PromoEditor";
import { AdminHeading } from "@/components/admin/ui";
import { requireAdmin } from "@/lib/server/auth";
import { getDraft } from "@/lib/server/content";

async function PromoContent() {
  await requireAdmin();
  const { value, published, version } = await getDraft("promo");
  return <PromoEditor initial={value} published={published} now={new Date().toISOString()} version={version} />;
}

export default function EditPromoPage() {
  return (
    <>
      <AdminHeading title="Promo">Atur kartu, urutan poster, caption, dan jadwal tayang.</AdminHeading>
      <Suspense fallback={<p role="status">Memuat editor promo…</p>}>
        <PromoContent />
      </Suspense>
    </>
  );
}
import { Suspense } from "react";
