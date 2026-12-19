"use client";

import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, useWatch } from "react-hook-form";
import { CircleAlert, Send, Star } from "lucide-react";
import { cn } from "@/lib/format";
import { feedbackSchema, type FeedbackSchemaValues } from "@/lib/schemas";
import { Button } from "@/components/ui/Button";
import { Field, Input, Textarea } from "@/components/ui/Input";

const ratingLabels: Record<number, string> = {
  1: "Kurang",
  2: "Biasa aja",
  3: "Lumayan",
  4: "Mantap",
  5: "Suka banget",
};

export function FeedbackForm() {
  const [submitted, setSubmitted] = useState(false);
  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<FeedbackSchemaValues>({
    resolver: zodResolver(feedbackSchema),
    defaultValues: {
      nama: "",
      kontak: "",
      rating: 0,
      pesan: "",
    },
  });

  const rating = useWatch({ control, name: "rating" });
  const pesanLength = useWatch({ control, name: "pesan" })?.length ?? 0;

  const onSubmit = () => {
    setSubmitted(true);
  };

  return (
    <div className="rounded-[2rem] border border-espresso/8 bg-cream-soft p-5 text-espresso shadow-card sm:p-7 lg:p-8">
      <div className="mb-6 flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-[0.68rem] font-bold uppercase tracking-[0.2em] text-caramel-dark">
            Form feedback
          </p>
          <h3 className="mt-2 font-display text-3xl font-semibold leading-tight tracking-[-0.025em]">
            Ceritain pengalamanmu.
          </h3>
        </div>
        <span className="rounded-full border border-caramel/30 bg-caramel/10 px-3 py-1.5 text-[0.68rem] font-bold uppercase tracking-[0.12em] text-caramel-dark">
          Belum terhubung ke admin
        </span>
      </div>

      <div className="mb-6 rounded-2xl border border-espresso/8 bg-cream px-4 py-3.5 text-xs leading-5 text-espresso/62">
        Form ini sudah memvalidasi isian, tetapi pengiriman feedback ke admin
        belum aktif di versi ini. Isian yang valid belum akan terkirim ke mana
        pun.
      </div>

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <Field id="feedback-nama" label="Nama" error={errors.nama?.message}>
            <Input
              id="feedback-nama"
              type="text"
              autoComplete="name"
              placeholder="Nama kamu"
              aria-invalid={Boolean(errors.nama)}
              aria-describedby={
                errors.nama ? "feedback-nama-error" : undefined
              }
              {...register("nama")}
            />
          </Field>

          <Field
            id="feedback-kontak"
            label="Kontak"
            optional
            error={errors.kontak?.message}
          >
            <Input
              id="feedback-kontak"
              type="text"
              placeholder="Instagram, email, atau nomor HP"
              aria-invalid={Boolean(errors.kontak)}
              aria-describedby={
                errors.kontak ? "feedback-kontak-error" : undefined
              }
              {...register("kontak")}
            />
          </Field>
        </div>

        <fieldset
          aria-describedby={errors.rating ? "feedback-rating-error" : undefined}
        >
          <legend className="text-sm font-semibold text-espresso">
            Rating pengalamanmu
          </legend>
          <div className="mt-2.5 flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-1.5 rounded-full border border-espresso/10 bg-cream px-2.5 py-1.5">
              {[1, 2, 3, 4, 5].map((value) => {
                const active = rating >= value;

                return (
                  <label
                    key={value}
                    className={cn(
                      "cursor-pointer rounded-full p-1.5 transition focus-within:ring-2 focus-within:ring-caramel/60",
                      active
                        ? "text-caramel-dark"
                        : "text-espresso/22 hover:text-caramel",
                    )}
                  >
                    <input
                      type="radio"
                      value={value}
                      className="sr-only"
                      aria-describedby={
                        errors.rating ? "feedback-rating-error" : undefined
                      }
                      {...register("rating", { valueAsNumber: true })}
                    />
                    <Star
                      aria-hidden="true"
                      className={cn("h-5 w-5", active && "fill-current")}
                    />
                    <span className="sr-only">
                      {value} bintang — {ratingLabels[value]}
                    </span>
                  </label>
                );
              })}
            </div>
            <span className="text-xs font-medium text-espresso/55">
              {rating > 0
                ? `${rating}/5 · ${ratingLabels[rating]}`
                : "Pilih 1–5 bintang"}
            </span>
          </div>
          {errors.rating ? (
            <p
              id="feedback-rating-error"
              role="alert"
              className="mt-2 text-xs font-medium text-maroon"
            >
              {errors.rating.message}
            </p>
          ) : null}
        </fieldset>

        <Field
          id="feedback-pesan"
          label="Pesan"
          error={errors.pesan?.message}
          hint={`${pesanLength}/1000 karakter · minimal 10 karakter`}
        >
          <Textarea
            id="feedback-pesan"
            rows={4}
            placeholder="Ceritakan suasana, menu favorit, pelayanan, atau saran buat Athera Space..."
            aria-invalid={Boolean(errors.pesan)}
            aria-describedby={
              errors.pesan ? "feedback-pesan-error" : "feedback-pesan-hint"
            }
            {...register("pesan")}
          />
        </Field>

        <Button type="submit" size="lg" className="w-full">
          <Send className="h-4 w-4" />
          Kirim Feedback
        </Button>

        {submitted ? (
          <div
            role="status"
            className="flex gap-3 rounded-2xl border border-caramel/30 bg-caramel/12 px-4 py-3.5 text-sm leading-6 text-espresso/78"
          >
            <CircleAlert
              aria-hidden="true"
              className="mt-0.5 h-4 w-4 shrink-0 text-caramel-dark"
            />
            <p>
              Isianmu sudah valid, tapi <strong>belum terkirim</strong> karena
              pengiriman feedback ke admin belum aktif. Untuk sekarang, tulis
              ulasanmu langsung di Google Maps agar bisa dibaca publik.
            </p>
          </div>
        ) : null}
      </form>
    </div>
  );
}
