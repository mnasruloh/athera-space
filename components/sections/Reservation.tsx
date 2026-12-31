import { RiPushpinLine } from "@remixicon/react";
import { ReservationForm } from "@/components/forms/ReservationForm";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { reservationWindow } from "@/lib/schemas";
import { siteConfig } from "@/data/site";
import { buttonStyles } from "@/components/ui/Button";

const steps = [
  {
    title: "Isi detail kedatangan",
    description:
      "Tanggal, jam kedatangan, nama, dan jumlah orang (minimal 4 orang).",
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

export function Reservation({ hours }: { hours: { opens: string; closes: string } }) {
  const { start, end } = reservationWindow(hours);
  return (
    <section
      id="reservasi"
      className="relative overflow-hidden bg-espresso py-[70px] text-cream sm:py-[86px] lg:py-[92px]"
    >
      <div className="relative mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[1fr_0.82fr] lg:items-center lg:gap-12">
        <Reveal>
          <SectionHeading
            eyebrow="Reservasi"
            eyebrowIcon={<RiPushpinLine className="h-3.5 w-3.5 lg:h-4 lg:w-4" />}
            title="Ada rencana bareng teman?"
            description="Mau datang ramai-ramai atau butuh tempat, kabarin kita rencana kedatanganmu."
            tone="light"
          />

          <ol className="mt-9 space-y-4">
            {steps.map((step, index) => (
              <li key={step.title} className="flex gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-cream/20 bg-cream/10 font-display text-[16px] font-semibold text-cream lg:text-[18px]">
                  {index + 1}
                </span>
                <span className="pt-0.5">
                  <span className="block text-[16px] font-semibold leading-7 text-cream lg:text-[18px] lg:leading-8">
                    {step.title}
                  </span>
                  <span className="mt-1 block text-[16px] leading-7 text-cream/65 lg:text-[18px] lg:leading-8">
                    {step.description}
                    {index === 0 && start <= end && ` Batas reservasi hingga pukul ${end.replace(":", ".")} WIB.`}
                  </span>
                </span>
              </li>
            ))}
          </ol>
        </Reveal>

        <Reveal>
          {start <= end ? <ReservationForm hours={hours} start={start} /> : (
            <a className={buttonStyles({ variant: "light" })} href={`https://wa.me/${siteConfig.contact.whatsappNumber}`} target="_blank" rel="noreferrer">
              Hubungi admin untuk reservasi
            </a>
          )}
        </Reveal>
      </div>
    </section>
  );
}
