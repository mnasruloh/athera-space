import type { Metadata } from "next";
import { connection } from "next/server";
import { Suspense } from "react";
import { nasiGorengKatsuPhoto } from "@/data/menu";
import { promoPosts } from "@/data/promo";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { MenuPromo } from "@/components/menu/MenuPromo";
import { MenuTabs } from "@/components/menu/MenuTabs";
import { buttonStyles } from "@/components/ui/Button";
import { visiblePromos } from "@/lib/content-schema";
import { getPublished, publicMenu } from "@/lib/server/content";

export const metadata: Metadata = {
  title: "Menu",
  description:
    "Menu lengkap Athera Space Purwokerto: main course, toast, roti bakar, Indomie, snack, kopi, non-kopi, teh, mojito, dan tambahan. Harga jelas dalam Rupiah.",
  alternates: {
    canonical: "/menu",
  },
  openGraph: {
    type: "website",
    locale: "id_ID",
    siteName: "Athera Space",
    title: "Menu — Athera Space Purwokerto",
    description:
      "Dari nasi, pasta, toast, sampai kopi dan mocktail. Intip pilihan food dan drink Athera Space sebelum mampir.",
    url: "/menu",
    images: [
      {
        url: nasiGorengKatsuPhoto.image,
        alt: nasiGorengKatsuPhoto.alt,
      },
    ],
  },
};

async function PublishedPromos() {
  if (!process.env.SUPABASE_URL || !process.env.SUPABASE_SECRET_KEY) return <MenuPromo posts={promoPosts} />;
  await connection();
  const posts = await getPublished("promo");
  return <MenuPromo posts={visiblePromos(posts, new Date().toISOString())} />;
}

export default async function MenuPage() {
  const [menu, homepage] = await Promise.all([getPublished("menu"), getPublished("beranda")]);
  return (
    <>
      <Navbar menuPage />
      <main id="konten">
        <section
          id="promo"
          aria-labelledby="promo-title"
          className="grid min-h-[calc(100dvh-var(--navbar-height))] items-center bg-espresso py-7 text-cream sm:py-10"
        >
          <div className="mx-auto grid w-full max-w-7xl items-start gap-6 px-5 sm:gap-8 sm:px-8 lg:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)] lg:items-center">
            <header>
              <h1 id="promo-title" className="font-display text-[24px] font-semibold leading-[1.1] tracking-[-0.03em] lg:text-[30px]">
                Lagi Promo
              </h1>
              <p className="mt-3 max-w-[42ch] text-[16px] leading-7 text-cream/80 lg:mt-4 lg:text-[18px] lg:leading-8">
                Promo lainnya segera hadir dan bakal kita update di sini.
                Mau pesan sesuatu? Yuk, cek pilihan dibawah.
              </p>
              <a
                href="#daftar-menu"
                className={buttonStyles({
                  variant: "light",
                  size: "sm",
                  className: "mt-4 focus-visible:ring-cream focus-visible:ring-offset-espresso sm:mt-6",
                })}
              >
                Lihat daftar menu
              </a>
            </header>

            <Suspense fallback={<div className="min-h-44" role="status" aria-label="Memuat promo" />}>
              <PublishedPromos />
            </Suspense>
          </div>
        </section>

        <MenuTabs menuGroups={publicMenu(menu)} />
      </main>
      <Footer hours={homepage.hours} />
    </>
  );
}
