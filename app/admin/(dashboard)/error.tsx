"use client";

import { Button } from "@/components/ui/Button";
import { AdminHeading } from "@/components/admin/ui";

export default function DashboardError({ reset }: { reset: () => void }) {
  return (
    <section>
      <AdminHeading title="Konten gagal dimuat">Cek koneksi dan migrasi Supabase, lalu coba lagi.</AdminHeading>
      <Button onClick={reset}>Coba lagi</Button>
    </section>
  );
}
