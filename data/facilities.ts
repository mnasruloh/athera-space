import type { Facility, RoomPhoto } from "@/types";

export const facilities: Facility[] = [
  { label: "Indoor ber-AC", icon: "wind" },
  { label: "Outdoor", icon: "trees" },
  { label: "WiFi", icon: "wifi" },
  { label: "Colokan listrik", icon: "plug" },
  { label: "Toilet", icon: "toilet" },
  { label: "Mushola", icon: "mushola" },
];

export const roomPhotos: RoomPhoto[] = [
  {
    id: "front",
    label: "Front Area",
    caption:
      "Ruangan non-smoke sebelah kasir dari pintu masuk yang cocok buat mampir sejenak tanpa berlama-lama.",
    image: "/images/rooms/01-front-area.webp",
    alt: "Front Area non-smoke Athera Space dengan sofa cokelat, meja kayu, dan dinding keramik putih.",
  },
  {
    id: "side",
    label: "Side Area",
    caption: "Ruangan samping tepat di belakang sebelah kiri yang cocok buat nugas atau ngobrol santai.",
    image: "/images/rooms/02-side-area.webp",
    alt: "Side Area non-smoke Athera Space dengan meja dan kursi kayu serta pendingin ruangan.",
  },
  {
    id: "indoor-smoke",
    label: "Indoor Smoke Area",
    caption: "Ruangan indoor di samping kanan front area yang cocok buat introvert/butuh ketenangan.",
    image: "/images/rooms/03-indoor-smoke-area.webp",
    alt: "Indoor Smoke Area Athera Space ber-AC dengan meja kayu, bangku panjang, dan partisi kaca.",
  },
  {
    id: "smoke",
    label: "Outdoor Smoke Area",
    caption: "Ruangan outdoor tepat lurus di belakang yang cocok untuk kebebasan sambil menghirup udara alami.",
    image: "/images/rooms/04-outdoor-smoke-area.webp",
    alt: "Outdoor Smoke Area Athera Space dengan mural art dan meja kayu.",
  },
];
