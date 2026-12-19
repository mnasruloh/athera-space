import { ArrowUpRight, Star } from "lucide-react";
import { siteConfig } from "@/data/site";
import { FeedbackForm } from "@/components/forms/FeedbackForm";
import { buttonStyles } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

const notes = [
  {
    title: "Cerita kamu berarti",
    description:
      "Masukan soal menu, suasana, pelayanan, atau fasilitas membantu Athera Space jadi tempat yang lebih nyaman.",
  },
  {
    title: "Ulasan publik di Google Maps",
    description:
      "Tulis langsung di Google Maps supaya pengunjung lain bisa membaca pengalamanmu dan menemukan lokasi kami.",
  },
  {
    title: "Pengiriman via situs segera hadir",
    description:
      "Setelah website admin aktif, feedback dari form ini akan masuk ke dasbor admin untuk ditindaklanjuti.",
  },
];

export function Feedback() {
  return (
    <section id="feedback" className="relative overflow-hidden bg-cream py-20 sm:py-24 lg:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-16 h-80 w-80 rounded-full bg-caramel/12 blur-3xl"
      />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start lg:gap-14">
          <Reveal>
            <SectionHeading
              eyebrow="Feedback & Ulasan"
              title="Ada masukan? Kami dengar."
              description="Ceritakan pengalamanmu di Athera Space lewat Google Maps, atau siapkan feedback lewat form yang akan tersambung ke admin."
            />

            <div className="mt-8 rounded-[1.75rem] border border-caramel/25 bg-caramel/12 p-5 sm:p-6">
              <div className="flex items-start gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-caramel text-espresso">
                  <Star className="h-5 w-5 fill-current" />
                </span>
                <div>
                  <p className="font-semibold leading-6 text-espresso">
                    Sudah pernah mampir? Tulis ulasan di Google Maps.
                  </p>
                  <p className="mt-1 text-sm leading-6 text-espresso/62">
                    Ulasanmu bisa langsung dibaca publik dan membantu orang lain
                    menemukan tempat nongkrong yang pas.
                  </p>
                </div>
              </div>
              <a
                href={siteConfig.maps.searchUrl}
                target="_blank"
                rel="noreferrer"
                className={buttonStyles({
                  variant: "primary",
                  size: "md",
                  className: "mt-5 w-full sm:w-auto",
                })}
              >
                Tulis Ulasan di Google Maps
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>

            <ul className="mt-8 space-y-5">
              {notes.map((note) => (
                <li key={note.title} className="flex gap-4">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-2 w-2 shrink-0 rounded-full bg-caramel"
                  />
                  <div>
                    <p className="font-semibold text-espresso">{note.title}</p>
                    <p className="mt-1 text-sm leading-6 text-espresso/62">
                      {note.description}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal>
            <FeedbackForm />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
