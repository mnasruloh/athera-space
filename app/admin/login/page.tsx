import { Suspense } from "react";
import { AuthPage } from "@/components/admin/AuthPage";

async function Login({ searchParams }: { searchParams: Promise<{ status?: string }> }) {
  return <AuthPage mode="login" confirmationFailed={(await searchParams).status === "konfirmasi"} />;
}

export default function LoginPage(props: { searchParams: Promise<{ status?: string }> }) {
  return <Suspense fallback={<p role="status" className="p-6">Memuat login…</p>}><Login {...props} /></Suspense>;
}
