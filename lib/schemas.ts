import { z } from "zod";
import { getTodayInputValue } from "@/lib/format";

const phoneRegex = /^(?:\+62|62|0)8[1-9][0-9]{6,11}$/;

export const reservationSchema = z.object({
  nama: z
    .string()
    .trim()
    .min(2, "Nama minimal 2 karakter.")
    .max(80, "Nama maksimal 80 karakter."),
  whatsapp: z
    .string()
    .trim()
    .refine((value) => phoneRegex.test(value.replace(/[\s-]/g, "")), {
      message: "Masukkan nomor WhatsApp yang valid, contoh 081234567890.",
    }),
  tanggal: z
    .string()
    .min(1, "Pilih tanggal reservasi.")
    .refine((value) => !Number.isNaN(new Date(`${value}T00:00:00`).getTime()), {
      message: "Tanggal tidak valid.",
    })
    .refine((value) => value >= getTodayInputValue(), {
      message: "Tanggal reservasi tidak boleh di masa lalu.",
    }),
  jam: z
    .string()
    .min(1, "Pilih jam kedatangan.")
    .refine((value) => value >= "10:00" && value <= "21:30", {
      message: "Pilih jam antara 10.00 dan 21.30 WIB.",
    }),
  jumlahOrang: z
    .number({ error: "Jumlah orang wajib diisi dengan angka." })
    .int("Jumlah orang harus berupa angka bulat.")
    .min(1, "Minimal 1 orang."),
  catatan: z
    .string()
    .trim()
    .max(300, "Catatan maksimal 300 karakter.")
    .optional(),
});

export type ReservationValues = z.infer<typeof reservationSchema>;

export const feedbackSchema = z.object({
  nama: z
    .string()
    .trim()
    .min(2, "Nama minimal 2 karakter.")
    .max(80, "Nama maksimal 80 karakter."),
  kontak: z
    .string()
    .trim()
    .max(120, "Kontak maksimal 120 karakter.")
    .optional(),
  rating: z
    .number()
    .int("Pilih rating 1–5.")
    .min(1, "Pilih rating 1–5.")
    .max(5, "Pilih rating 1–5."),
  pesan: z
    .string()
    .trim()
    .min(10, "Pesan minimal 10 karakter.")
    .max(1000, "Pesan maksimal 1.000 karakter."),
});

export type FeedbackSchemaValues = z.infer<typeof feedbackSchema>;
