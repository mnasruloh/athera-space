import { formatDateLong } from "@/lib/format";
import type { ReservationValues } from "@/lib/schemas";

type ReservationMessageInput = Omit<ReservationValues, "jumlahOrang"> & {
  jumlahOrang: number;
};

export function buildReservationMessage(values: ReservationMessageInput): string {
  const lines = [
    "Halo Admin Athera Space, saya ingin reservasi tempat.",
    "",
    `Nama: ${values.nama}`,
    `No. WhatsApp: ${values.whatsapp}`,
    `Tanggal: ${formatDateLong(values.tanggal)}`,
    `Jam: ${values.jam} WIB`,
    `Jumlah orang: ${values.jumlahOrang} orang`,
    values.catatan?.trim() ? `Catatan: ${values.catatan.trim()}` : null,
    "",
    "Terima kasih.",
  ];

  return lines.filter((line): line is string => line !== null).join("\n");
}

export function buildWhatsAppUrl(number: string, message: string): string {
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}
