"use client";

import { useEffect, useRef, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, useWatch } from "react-hook-form";
import { RiArrowRightUpLine, RiCalendarEventLine, RiSendPlaneLine, RiTimeLine } from "@remixicon/react";
import { siteConfig } from "@/data/site";
import { formatDateShort, getTodayInputValue } from "@/lib/format";
import { reservationSchema, type ReservationValues } from "@/lib/schemas";
import { buildReservationMessage, buildWhatsAppUrl } from "@/lib/whatsapp";
import { Button } from "@/components/ui/Button";
import { Field, Input, Textarea } from "@/components/ui/Input";

export function ReservationForm({ hours, start }: { hours: { opens: string; closes: string }; start: string }) {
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
    control,
    formState: { errors },
  } = useForm<ReservationValues>({
    resolver: zodResolver(reservationSchema(hours)),
    defaultValues: {
      nama: "",
      tanggal: "",
      jam: "",
      catatan: "",
    },
  });

  const tanggalValue = useWatch({ control, name: "tanggal" });
  const tanggalDisplay = formatDateShort(tanggalValue ?? "");

  const onSubmit = (values: ReservationValues) => {
    const message = buildReservationMessage(values);
    const url = buildWhatsAppUrl(siteConfig.contact.whatsappNumber, message);

    setLastWhatsAppUrl(url);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="rounded-[2rem] border border-espresso/10 bg-white p-5 text-espresso shadow-soft sm:p-6">
      <p className="mb-3 text-[14px] font-bold tracking-[-0.01em] text-espresso lg:text-[16px]">
        Form Reservasi
      </p>

      <form
        ref={formRef}
        onSubmit={handleSubmit(onSubmit, () => setLastWhatsAppUrl(null))}
        noValidate
        className="space-y-3.5"
      >
        <div className="grid grid-cols-2 gap-3">
          <Field
            id="tanggal"
            label="Tanggal"
            error={errors.tanggal?.message}
            className="min-w-0"
          >
            <div className="group/date relative rounded-2xl focus-within:ring-2 focus-within:ring-espresso/15">
              <Input
                id="tanggal-display"
                type="text"
                inputMode="none"
                placeholder="dd/mm/yyyy"
                value={tanggalDisplay}
                readOnly
                tabIndex={-1}
                aria-hidden="true"
                aria-invalid={Boolean(errors.tanggal)}
                className="pointer-events-none pr-11 group-hover/date:border-espresso/55 group-focus-within/date:border-espresso/65"
              />
              <Input
                id="tanggal"
                type="date"
                className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
                aria-invalid={Boolean(errors.tanggal)}
                aria-describedby={errors.tanggal ? "tanggal-error" : undefined}
                onClick={(event) => {
                  const input = event.currentTarget;

                  if (typeof input.showPicker === "function") {
                    try {
                      input.showPicker();
                    } catch {
                      input.focus();
                    }
                  }
                }}
                {...register("tanggal")}
              />
              <RiCalendarEventLine
                aria-hidden="true"
                className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-espresso/70"
              />
            </div>
          </Field>

          <Field
            id="jam"
            label="Jam kedatangan"
            error={errors.jam?.message}
            className="min-w-0"
          >
            <div className="relative">
              <Input
                id="jam"
                type="text"
                autoComplete="off"
                placeholder={start.replace(":", ".")}
                className="min-w-0 pr-11"
                aria-invalid={Boolean(errors.jam)}
                aria-describedby={errors.jam ? "jam-error" : undefined}
                {...register("jam")}
              />
              <RiTimeLine
                aria-hidden="true"
                className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-espresso/70"
              />
            </div>
          </Field>
        </div>

        <div className="grid grid-cols-[minmax(0,1fr)_6.5rem] gap-3 sm:grid-cols-[minmax(0,1fr)_160px]">
          <Field
            id="nama"
            label="Nama"
            error={errors.nama?.message}
            className="min-w-0"
          >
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
            id="jumlahOrang"
            label="Jumlah orang"
            error={errors.jumlahOrang?.message}
            className="min-w-0"
          >
            <Input
              id="jumlahOrang"
              type="number"
              min={4}
              inputMode="numeric"
              placeholder="4"
              aria-invalid={Boolean(errors.jumlahOrang)}
              aria-describedby={
                errors.jumlahOrang ? "jumlahOrang-error" : undefined
              }
              {...register("jumlahOrang", { valueAsNumber: true })}
            />
          </Field>
        </div>

        <Field
          id="catatan"
          label="Catatan"
          optional
          error={errors.catatan?.message}
        >
          <Textarea
            id="catatan"
            rows={2}
            placeholder="Tulis catatan tambahan kalau ada..."
            aria-invalid={Boolean(errors.catatan)}
            aria-describedby={
              errors.catatan ? "catatan-error" : "catatan-hint"
            }
            {...register("catatan")}
          />
        </Field>

        <Button type="submit" size="lg" className="w-full">
          <RiSendPlaneLine className="h-4 w-4" />
          Teruskan ke WhatsApp Admin
        </Button>

        {lastWhatsAppUrl ? (
          <div
            role="status"
            className="rounded-2xl border border-espresso/15 bg-cream px-4 py-3 text-[14px] leading-6 text-espresso/80 lg:text-[16px] lg:leading-7"
          >
            WhatsApp seharusnya terbuka di tab baru. Kalau tidak terbuka,{" "}
            <a
              href={lastWhatsAppUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 font-bold text-espresso underline decoration-espresso/30 underline-offset-4 hover:decoration-espresso"
            >
              klik di sini
              <RiArrowRightUpLine className="h-3.5 w-3.5" />
            </a>
            .
          </div>
        ) : null}
      </form>
    </div>
  );
}
