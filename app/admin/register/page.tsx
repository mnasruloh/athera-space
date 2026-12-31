import { Suspense } from "react";
import { AuthPage } from "@/components/admin/AuthPage";

export default function RegisterPage() {
  return (
    <Suspense fallback={<p role="status" className="p-6">Memuat pendaftaran…</p>}>
      <AuthPage mode="register" />
    </Suspense>
  );
}
