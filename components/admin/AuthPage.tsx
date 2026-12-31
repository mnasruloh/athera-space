import Image from "next/image";
import Link from "next/link";
import { connection } from "next/server";
import { adminConfigured } from "@/lib/server/supabase-config";
import { AuthForm } from "./AuthForm";
import { AdminHeading, panelClass } from "./ui";

export async function AuthPage({ mode, confirmationFailed }: { mode: "login" | "register"; confirmationFailed?: boolean }) {
  await connection();
  const registering = mode === "register";
  const configured = adminConfigured();
  return (
    <main className="grid min-h-dvh place-items-center px-5 py-10">
      <div className={`w-full max-w-md ${panelClass} shadow-soft`}>
        <Link href="/" aria-label="Beranda Athera Space" className="mb-6 inline-flex">
          <Image src="/images/brand/logo-athera.png" alt="Athera Space" width={1400} height={465} className="h-9 w-auto" />
        </Link>
        <AdminHeading title={registering ? "Daftar pengelola" : "Masuk ke dashboard"}>
          {registering ? "Pakai email yang sudah diberi akses." : "Kelola beranda, menu, dan promo."}
        </AdminHeading>
        {!configured && <p className="rounded-xl bg-cream p-3 text-[14px] lg:text-[16px]">Hubungkan Supabase dan atur email pengelola untuk memakai dashboard.</p>}
        {confirmationFailed && <p role="alert" className="rounded-xl bg-cream p-3 text-[14px] lg:text-[16px]">Tautan konfirmasi sudah kedaluwarsa atau tidak valid.</p>}
        <AuthForm mode={mode} configured={configured} />
        <p className="mt-5 text-[14px] lg:text-[16px]">
          {registering ? "Sudah punya akun? " : "Belum punya akun? "}
          <Link className="font-bold underline underline-offset-4" href={registering ? "/admin/login" : "/admin/register"}>
            {registering ? "Masuk" : "Daftar"}
          </Link>
        </p>
      </div>
    </main>
  );
}
