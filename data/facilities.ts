import type { Facility, RoomPhoto } from "@/types";

export const facilities: Facility[] = [
  { label: "Indoor ber-AC", icon: "wind" },
  { label: "Area non-smoking", icon: "cigarette-off" },
  { label: "Area smoking", icon: "cigarette" },
  { label: "Area outdoor", icon: "trees" },
  { label: "WiFi", icon: "wifi" },
  { label: "Colokan listrik", icon: "plug" },
  { label: "Parkir luas", icon: "car" },
];

export const roomPhotos: RoomPhoto[] = [
  {
    id: "non-smoke",
    label: "Non-Smoke Area",
    caption: "Indoor ber-AC dengan bangku panjang dan meja kayu.",
    image: "/images/rooms/non-smoke-area.webp",
    alt: "Area non-smoking Athera Space dengan sofa cokelat, meja kayu, dan dinding keramik putih.",
  },
  {
    id: "side",
    label: "Side Area",
    caption: "Sudut tenang untuk nugas atau ngobrol santai.",
    image: "/images/rooms/side-area.webp",
    alt: "Area side Athera Space dengan meja dan kursi kayu serta pendingin ruangan.",
  },
  {
    id: "smoke",
    label: "Smoke Area",
    caption: "Ruang khusus merokok dengan mural dan sirkulasi udara.",
    image: "/images/rooms/smoke-area.webp",
    alt: "Area smoking Athera Space dengan meja kayu dan mural orang sedang mengobrol.",
  },
];

export const outdoorPhoto: RoomPhoto = {
  id: "outdoor",
  label: "Outdoor",
  caption: "Tampak depan Athera Space di Jl. Prof. Dr. Suharso.",
  image: "/images/rooms/outdoor.webp",
  alt: "Tampak depan Athera Space dengan signage athera by TemanNongkrong dan area kaca lebar.",
};
