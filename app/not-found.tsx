import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { buttonStyles } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <>
      <Navbar minimal />
      <main
        id="konten"
        className="paper-grain relative flex min-h-[68vh] items-center overflow-hidden bg-cream py-20 sm:py-24"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-28 top-10 h-96 w-96 rounded-full bg-caramel/16 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-maroon/10 blur-3xl"
        />

        <div className="relative mx-auto w-full max-w-7xl px-5 sm:px-8">
          <div className="mx-auto max-w-xl text-center">
            <p className="font-display text-[6.5rem] font-semibold leading-none tracking-[-0.06em] text-caramel/45 sm:text-[8.5rem]">
              404
            </p>
            <h1 className="text-balance mt-2 font-display text-4xl font-semibold leading-[1.04] tracking-[-0.03em] text-espresso sm:text-5xl">
              Nyasar, ya? Mejanya masih ada kok.
            </h1>
            <p className="text-pretty mx-auto mt-5 max-w-md text-base leading-7 text-espresso/65">
              Halaman yang kamu cari tidak ditemukan. Balik ke beranda atau
              langsung intip menu favorit di Athera Space.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Link
                href="/"
                className={buttonStyles({
                  variant: "primary",
                  size: "lg",
                  className: "w-full sm:w-auto",
                })}
              >
                <ArrowLeft className="h-4 w-4" />
                Kembali ke Beranda
              </Link>
              <Link
                href="/menu"
                className={buttonStyles({
                  variant: "outline",
                  size: "lg",
                  className: "w-full sm:w-auto",
                })}
              >
                Lihat Menu
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
