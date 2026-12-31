import { z } from "zod";
import { getTodayInputValue } from "@/lib/format";

type Hours = { opens: string; closes: string };

export function reservationWindow(hours: Hours) {
  return { start: hours.opens, end: hours.closes !== "00:00" && hours.closes < "18:00" ? hours.closes : "18:00" };
}

export function reservationSchema(hours: Hours) {
  const { start, end } = reservationWindow(hours);
  return z.object({
  nama: z
    .string()
    .trim()
    .min(1, "Nama wajib diisi.")
    .min(3, "Nama minimal 3 karakter.")
    .max(80, "Nama maksimal 80 karakter."),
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
    .trim()
    .min(1, "Isi jam kedatangan.")
    .regex(
      /^(?:0\d|1\d|2[0-3])[:.][0-5]\d$/,
      "Format jam HH.MM atau HH:MM.",
    )
    .refine((value) => {
      const normalized = value.replace(".", ":");
      return normalized >= start && normalized <= end;
    }, start > end ? "Reservasi via form tidak tersedia pada jam buka saat ini." : `Jam reservasi antara ${start.replace(":", ".")} dan ${end.replace(":", ".")} WIB.`),
  jumlahOrang: z
    .number({ error: "Jumlah orang wajib diisi dengan angka." })
    .int("Jumlah orang harus berupa angka bulat.")
    .min(4, "Minimal 4 orang."),
  catatan: z
    .string()
    .trim()
    .max(300, "Catatan maksimal 300 karakter.")
    .optional(),
  });
}

export type ReservationValues = z.infer<ReturnType<typeof reservationSchema>>;
