import { ArrowUpRight, Clock, MessageCircle, ShieldCheck } from "lucide-react";
import { siteConfig } from "@/data/site";
import { ReservationForm } from "@/components/forms/ReservationForm";
import { buttonStyles } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

const steps = [
  {
    title: "Isi detail kedatangan",
    description: "Nama, nomor WhatsApp, tanggal, jam, dan jumlah orang.",
  },
  {
    title: "Kirim ke WhatsApp admin",
    description: "Pesan reservasi otomatis tersusun rapi dan siap dikirim.",
  },
  {
    title: "Tunggu konfirmasi admin",
    description: "Admin akan membantu mengecek ketersediaan tempat.",
  },
];

export function Reservation() {
  return (
    <section
      id="reservasi"
      className="paper-grain paper-grain-dark relative overflow-hidden bg-maroon py-20 text-cream-soft sm:py-24 lg:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-28 top-10 h-96 w-96 rounded-full bg-espresso/30 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-caramel/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-8 top-8 hidden h-64 w-64 rounded-full border border-dashed border-cream-soft/15 lg:block"
      />

      <div className="relative mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[1fr_0.92fr] lg:items-center lg:gap-16">
        <Reveal>
          <SectionHeading
            eyebrow="Reservasi Tempat"
            title="Ada rencana bareng teman? Kabarin dulu, yuk."
            description="Mau datang ramai-ramai atau butuh tempat buat ngobrol panjang, isi form singkat ini. Pesannya langsung diteruskan ke WhatsApp admin."
            tone="light"
          />

          <ol className="mt-9 space-y-4">
            {steps.map((step, index) => (
              <li key={step.title} className="flex gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-cream-soft/25 bg-cream-soft/10 font-display text-base font-semibold text-cream-soft">
                  {index + 1}
                </span>
                <span className="pt-0.5">
                  <span className="block font-semibold text-cream-soft">
                    {step.title}
                  </span>
                  <span className="mt-1 block text-sm leading-6 text-cream-soft/62">
                    {step.description}
                  </span>
                </span>
              </li>
            ))}
          </ol>

          <div className="mt-8 flex flex-wrap gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-cream-soft/16 bg-espresso/18 px-4 py-2 text-xs font-semibold text-cream-soft/82">
              <Clock className="h-3.5 w-3.5 text-caramel" />
              {siteConfig.hours.label} · {siteConfig.hours.time}
            </span>
            <span className="inline-flex items-center gap-2 rounded-full border border-cream-soft/16 bg-espresso/18 px-4 py-2 text-xs font-semibold text-cream-soft/82">
              <ShieldCheck className="h-3.5 w-3.5 text-caramel" />
              Dikonfirmasi admin via WhatsApp
            </span>
          </div>

          <div className="mt-8 rounded-2xl border border-cream-soft/12 bg-espresso/20 p-4 text-sm leading-6 text-cream-soft/66">
            Belum ada aturan khusus untuk reservasi. Admin akan bantu cek
            ketersediaan tempat dan mengonfirmasi lewat WhatsApp.
          </div>

          <a
            href={`https://wa.me/${siteConfig.contact.whatsappNumber}`}
            target="_blank"
            rel="noreferrer"
            className={buttonStyles({
              variant: "outlineLight",
              size: "md",
              className: "mt-7",
            })}
          >
            <MessageCircle className="h-4 w-4" />
            Chat admin: {siteConfig.contact.whatsappDisplay}
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </Reveal>

        <Reveal>
          <ReservationForm />
        </Reveal>
      </div>
    </section>
  );
}
