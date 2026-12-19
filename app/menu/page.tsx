import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, MapPin } from "lucide-react";
import { heroProducts } from "@/data/menu";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { MenuTabs } from "@/components/menu/MenuTabs";
import { Badge } from "@/components/ui/Badge";
import { buttonStyles } from "@/components/ui/Button";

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
        url: "/images/menu/athera-platter.webp",
        alt: "Athera Platter di menu Athera Space",
      },
    ],
  },
};

export default function MenuPage() {
  return (
    <>
      <Navbar minimal />
      <main id="konten">
        <section className="paper-grain relative overflow-hidden bg-cream pb-12 pt-10 sm:pb-16 sm:pt-14">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-32 top-0 h-96 w-96 rounded-full bg-caramel/14 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-maroon/8 blur-3xl"
          />

          <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
            <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-14">
              <div>
                <p className="flex items-center gap-2.5 text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-caramel-dark">
                  <span aria-hidden="true" className="h-px w-7 bg-caramel" />
                  Menu Athera
                </p>
                <h1 className="text-balance mt-4 font-display text-[3.2rem] font-semibold leading-[0.98] tracking-[-0.04em] text-espresso sm:text-6xl lg:text-[4.5rem]">
                  Menu lengkap, dari dapur sampai gelas.
                </h1>
                <p className="text-pretty mt-5 max-w-xl text-base leading-7 text-espresso/68 sm:text-lg">
                  Mau makan berat, ngemil sambil nugas, atau sekadar ngopi
                  lama—semuanya ada di sini. Pilih kategori Food atau Drink,
                  lalu cek harga dan ukuran M/L-nya.
                </p>

                <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                  <a
                    href="#food"
                    className={buttonStyles({
                      variant: "primary",
                      size: "lg",
                      className: "w-full sm:w-auto",
                    })}
                  >
                    Lihat Food
                    <ArrowRight className="h-4 w-4" />
                  </a>
                  <a
                    href="#drink"
                    className={buttonStyles({
                      variant: "outline",
                      size: "lg",
                      className: "w-full sm:w-auto",
                    })}
                  >
                    Lihat Drink
                    <ArrowRight className="h-4 w-4" />
                  </a>
                </div>

                <p className="mt-5 flex items-center gap-2 text-xs font-medium leading-5 text-espresso/50">
                  <MapPin className="h-3.5 w-3.5 shrink-0 text-caramel-dark" />
                  Harga dalam Rupiah dan dapat berubah sewaktu-waktu.
                </p>
              </div>

              <div className="relative mx-auto w-full max-w-[600px]">
                <div className="relative overflow-hidden rounded-[2.35rem] border border-espresso/8 bg-gradient-to-b from-cream-soft via-cream-deep/65 to-caramel/25 px-3 pb-7 pt-12 shadow-soft sm:rounded-[2.75rem] sm:px-7 sm:pb-9 sm:pt-14">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute left-1/2 top-0 h-[125%] w-[125%] -translate-x-1/2 rounded-[50%] border border-cream-soft/65"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute left-1/2 top-8 h-[115%] w-[110%] -translate-x-1/2 rounded-[50%] bg-cream-soft/30 blur-2xl"
                  />

                  <div className="absolute left-5 top-5 z-10">
                    <Badge variant="maroon" className="normal-case tracking-[0.06em]">
                      Food, Drink & Tambahan
                    </Badge>
                  </div>
                  <div className="absolute right-5 top-5 z-10 hidden sm:block">
                    <Badge variant="cream" className="normal-case tracking-[0.04em]">
                      Harga jujur, porsi nyata
                    </Badge>
                  </div>

                  <div className="relative grid grid-cols-3 items-end gap-1.5 sm:gap-5">
                    {heroProducts.map((product, index) => (
                      <div
                        key={product.id}
                        className={`group relative flex items-end justify-center ${
                          index === 1
                            ? "z-[2] -translate-y-2 sm:-translate-y-4"
                            : "z-[1]"
                        }`}
                      >
                        <div
                          aria-hidden="true"
                          className={`absolute rounded-full bg-caramel/20 blur-2xl ${
                            index === 1
                              ? "inset-x-[5%] bottom-[8%] top-[18%]"
                              : "inset-x-[10%] bottom-[6%] top-[22%]"
                          }`}
                        />
                        <div
                          className={`relative w-full ${
                            index === 2
                              ? "aspect-[5/4] max-w-[290px] translate-y-1"
                              : index === 1
                                ? "aspect-[4/5] max-w-[170px]"
                                : "aspect-[4/5] max-w-[165px]"
                          }`}
                        >
                          <Image
                            src={product.image}
                            alt={product.alt}
                            fill
                            priority={index === 0}
                            sizes="(max-width: 640px) 30vw, (max-width: 1024px) 28vw, 230px"
                            className="object-contain drop-shadow-[0_22px_18px_rgba(43,22,10,0.2)] transition duration-700 ease-out group-hover:-translate-y-1.5 group-hover:scale-[1.03]"
                          />
                        </div>
                      </div>
                    ))}
                  </div>

                  <p className="relative mt-4 text-center text-[0.64rem] font-semibold uppercase tracking-[0.16em] text-espresso/42">
                    Ice Taro Latte · Lychee Tea Boba · Athera Platter
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <MenuTabs />

        <section className="bg-cream px-5 pb-20 sm:px-8 sm:pb-24">
          <div className="paper-grain paper-grain-dark relative mx-auto mt-4 max-w-7xl overflow-hidden rounded-[2.5rem] bg-maroon px-6 py-12 text-cream-soft shadow-soft sm:px-10 sm:py-14 lg:px-14 lg:py-16">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-20 -top-24 h-80 w-80 rounded-full bg-caramel/18 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-28 -left-16 h-80 w-80 rounded-full bg-espresso/30 blur-3xl"
            />

            <div className="relative grid items-center gap-8 lg:grid-cols-[1fr_auto] lg:gap-12">
              <div>
                <p className="flex items-center gap-2.5 text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-caramel">
                  <span aria-hidden="true" className="h-px w-7 bg-caramel/70" />
                  Mau mampir?
                </p>
                <h2 className="text-balance mt-3 max-w-2xl font-display text-4xl font-semibold leading-[1.04] tracking-[-0.03em] text-cream-soft sm:text-5xl">
                  Sudah nemu favoritnya? Ajak teman, yuk.
                </h2>
                <p className="mt-4 max-w-xl text-sm leading-6 text-cream-soft/68 sm:text-base">
                  Kabarin dulu rencana datangmu lewat form reservasi supaya
                  admin bisa bantu cek ketersediaan tempat.
                </p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
                <Link
                  href="/#reservasi"
                  className={buttonStyles({
                    variant: "light",
                    size: "lg",
                    className: "shrink-0",
                  })}
                >
                  Reservasi Tempat
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/#lokasi"
                  className={buttonStyles({
                    variant: "outlineLight",
                    size: "lg",
                    className: "shrink-0",
                  })}
                >
                  Lihat Lokasi
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
