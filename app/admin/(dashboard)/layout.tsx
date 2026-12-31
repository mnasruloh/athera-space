import Image from "next/image";
import Link from "next/link";
import { Suspense, type ReactNode } from "react";
import { RiLogoutBoxRLine, RiUserLine } from "@remixicon/react";
import { logout } from "@/app/admin/actions";
import { AdminNav } from "@/components/admin/AdminNav";
import { smallButtonClass } from "@/components/admin/ui";
import { requireAdmin } from "@/lib/server/auth";

async function Dashboard({ children }: { children: ReactNode }) {
  const admin = await requireAdmin();
  return (
    <div className="mx-auto max-w-7xl lg:grid lg:min-h-dvh lg:grid-cols-[13rem_minmax(0,1fr)]">
      <aside className="px-5 pt-4 lg:border-r lg:border-espresso/15 lg:py-9">
        <div className="mb-3 flex items-center lg:mb-5 lg:h-[2.8125rem]">
          <Link href="/admin/beranda">
            <Image src="/images/brand/logo-athera.png" alt="Athera Space" width={1400} height={465} className="h-8 w-auto lg:translate-y-1" />
          </Link>
        </div>
        <AdminNav />
        <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3 lg:mt-7 lg:grid-cols-1 lg:border-t lg:border-espresso/12 lg:pt-3">
          <p className="flex min-h-10 min-w-0 items-center gap-1.5 text-[14px] font-semibold leading-6 lg:min-h-0 lg:gap-[5px] lg:text-[16px]">
            <RiUserLine aria-hidden="true" className="size-[17px] shrink-0 lg:size-3 lg:-translate-x-0.5" />
            <span className="min-w-0 wrap-break-word">{admin.name}</span>
          </p>
          <form action={logout}>
            <button className={`${smallButtonClass} inline-flex min-h-10 items-center gap-1.5 lg:gap-[5px] lg:border-0 lg:px-0`} type="submit">
              <RiLogoutBoxRLine aria-hidden="true" className="size-[17px] lg:size-3 lg:-translate-x-0.5" /> Keluar
            </button>
          </form>
        </div>
      </aside>
      <main className="min-w-0 px-5 pt-6 pb-[calc(5.5rem+env(safe-area-inset-bottom,0px))] lg:px-10 lg:py-9">{children}</main>
      <AdminNav mobile />
    </div>
  );
}

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <Suspense fallback={<p role="status" className="p-6">Memuat dashboard…</p>}>
      <Dashboard>{children}</Dashboard>
    </Suspense>
  );
}
