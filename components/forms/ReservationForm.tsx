"use client";

import { useEffect, useRef, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { ArrowUpRight, Send } from "lucide-react";
import { siteConfig } from "@/data/site";
import { getTodayInputValue } from "@/lib/format";
import { reservationSchema, type ReservationValues } from "@/lib/schemas";
import { buildReservationMessage, buildWhatsAppUrl } from "@/lib/whatsapp";
import { Button } from "@/components/ui/Button";
import { Field, Input, Textarea } from "@/components/ui/Input";

export function ReservationForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [lastWhatsAppUrl, setLastWhatsAppUrl] = useState<string | null>(null);

  useEffect(() => {
    const dateInput = formRef.current?.querySelector<HTMLInputElement>(
      'input[name="tanggal"]',
    );
    dateInput?.setAttribute("min", getTodayInputValue());
  }, []);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ReservationValues>({
    resolver: zodResolver(reservationSchema),
    defaultValues: {
      nama: "",
      whatsapp: "",
      tanggal: "",
      jam: "",
      jumlahOrang: 2,
      catatan: "",
    },
  });

  const onSubmit = (values: ReservationValues) => {
    const message = buildReservationMessage(values);
    const url = buildWhatsAppUrl(siteConfig.contact.whatsappNumber, message);

    setLastWhatsAppUrl(url);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="rounded-[2rem] border border-white/35 bg-cream-soft p-5 text-espresso shadow-soft sm:p-7 lg:p-8">
      <div className="mb-6">
        <p className="text-[0.68rem] font-bold uppercase tracking-[0.2em] text-caramel-dark">
          Form reservasi
        </p>
        <h3 className="mt-2 font-display text-3xl font-semibold leading-tight tracking-[-0.025em]">
          Kabarin rencana datangmu.
        </h3>
        <p className="mt-2 text-sm leading-6 text-espresso/60">
          Isi detailnya, lalu lanjutkan pengiriman lewat WhatsApp admin.
        </p>
      </div>

      <form
        ref={formRef}
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        className="space-y-5"
      >
        <div className="grid gap-5 sm:grid-cols-2">
          <Field id="nama" label="Nama" error={errors.nama?.message}>
            <Input
              id="nama"
              type="text"
              autoComplete="name"
              placeholder="Nama kamu"
              aria-invalid={Boolean(errors.nama)}
              aria-describedby={errors.nama ? "nama-error" : undefined}
              {...register("nama")}
            />
          </Field>

          <Field
            id="whatsapp"
            label="Nomor WhatsApp"
            error={errors.whatsapp?.message}
          >
            <Input
              id="whatsapp"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              placeholder="08xxxxxxxxxx"
              aria-invalid={Boolean(errors.whatsapp)}
              aria-describedby={errors.whatsapp ? "whatsapp-error" : undefined}
              {...register("whatsapp")}
            />
          </Field>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <Field id="tanggal" label="Tanggal" error={errors.tanggal?.message}>
            <Input
              id="tanggal"
              type="date"
              aria-invalid={Boolean(errors.tanggal)}
              aria-describedby={errors.tanggal ? "tanggal-error" : undefined}
              {...register("tanggal")}
            />
          </Field>

          <Field
            id="jam"
            label="Jam kedatangan"
            error={errors.jam?.message}
            hint="Pilih antara 10.00–21.30 WIB."
          >
            <Input
              id="jam"
              type="time"
              min="10:00"
              max="21:30"
              step={1800}
              aria-invalid={Boolean(errors.jam)}
              aria-describedby={errors.jam ? "jam-error" : "jam-hint"}
              {...register("jam")}
            />
          </Field>
        </div>

        <Field
          id="jumlahOrang"
          label="Jumlah orang"
          error={errors.jumlahOrang?.message}
        >
          <Input
            id="jumlahOrang"
            type="number"
            min={1}
            inputMode="numeric"
            aria-invalid={Boolean(errors.jumlahOrang)}
            aria-describedby={
              errors.jumlahOrang ? "jumlahOrang-error" : undefined
            }
            {...register("jumlahOrang", { valueAsNumber: true })}
          />
        </Field>

        <Field
          id="catatan"
          label="Catatan"
          optional
          error={errors.catatan?.message}
          hint="Contoh: butuh meja untuk 6 orang atau request area tertentu."
        >
          <Textarea
            id="catatan"
            rows={3}
            placeholder="Tulis catatan tambahan kalau ada..."
            aria-invalid={Boolean(errors.catatan)}
            aria-describedby={
              errors.catatan ? "catatan-error" : "catatan-hint"
            }
            {...register("catatan")}
          />
        </Field>

        <Button type="submit" size="lg" className="w-full">
          <Send className="h-4 w-4" />
          Lanjutkan ke WhatsApp Admin
        </Button>

        <p className="text-center text-xs leading-5 text-espresso/52">
          Dengan mengirim form, kamu akan diarahkan ke WhatsApp admin. Data
          hanya dipakai untuk konfirmasi reservasi.
        </p>

        {lastWhatsAppUrl ? (
          <div
            role="status"
            className="rounded-2xl border border-caramel/25 bg-caramel/10 px-4 py-3 text-sm leading-6 text-espresso/75"
          >
            WhatsApp seharusnya terbuka di tab baru. Kalau tidak terbuka,{" "}
            <a
              href={lastWhatsAppUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 font-bold text-maroon underline decoration-maroon/30 underline-offset-4 hover:decoration-maroon"
            >
              klik di sini
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            .
          </div>
        ) : null}
      </form>
    </div>
  );
}
