export const siteConfig = {
  name: "Athera Space",
  wordmark: "athera",
  byline: "by TemanNongkrong",
  tagline: "A warm space to gather, create and unwind",
  headline: "Ruang hangat untuk berkumpul, berkarya, dan melepas penat.",
  description:
    "Athera Space adalah ruang hangat di Purwokerto untuk berkumpul, berkarya, dan melepas penat. Nikmati kopi, makanan, WiFi, dan suasana nyaman setiap hari 10.00–22.00 WIB.",
  shortDescription:
    "Ruang hangat untuk berkumpul, berkarya, dan melepas penat di Purwokerto.",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "https://athera-space.vercel.app",
  address: {
    street: "Jl. Prof. Dr. Suharso No. 5",
    village: "Arcawinangun",
    district: "Kec. Purwokerto Timur",
    regency: "Kabupaten Banyumas",
    region: "Jawa Tengah",
    postalCode: "53113",
    country: "ID",
    full: "Jl. Prof. Dr. Suharso No. 5, Arcawinangun, Kec. Purwokerto Timur, Kabupaten Banyumas, Jawa Tengah 53113",
  },
  maps: {
    label: "Athera Space, Jl. Prof. Dr. Suharso No. 5, Arcawinangun, Purwokerto Timur, Banyumas",
    searchUrl:
      "https://www.google.com/maps/search/?api=1&query=Athera%20Space%2C%20Jl.%20Prof.%20Dr.%20Suharso%20No.%205%2C%20Arcawinangun%2C%20Purwokerto%20Timur%2C%20Banyumas",
    directionsUrl:
      "https://www.google.com/maps/dir/?api=1&destination=Athera%20Space%2C%20Jl.%20Prof.%20Dr.%20Suharso%20No.%205%2C%20Arcawinangun%2C%20Purwokerto%20Timur%2C%20Banyumas",
    embedUrl:
      "https://www.google.com/maps?q=-7.4177133,109.2531478&z=16&output=embed",
  },
  hours: {
    label: "Setiap hari",
    time: "10.00–22.00 WIB",
    opens: "10:00",
    closes: "22:00",
    timezone: "Asia/Jakarta",
  },
  contact: {
    whatsappDisplay: "0816-4222-292",
    whatsappRaw: "08164222292",
    whatsappNumber: "628164222292",
  },
  socials: {
    instagram: {
      label: "Instagram",
      handle: "@atheraspace",
      url: "https://www.instagram.com/atheraspace",
    },
    tiktok: {
      label: "TikTok",
      handle: "@athera.space",
      url: "https://www.tiktok.com/@athera.space",
    },
  },
  /**
   * Rating diisi manual setelah dicek langsung di Google Maps.
   * Selama null, angka tidak ditampilkan di halaman.
   */
  googleRating: 5 as number | null,
  googleReviewCount: 120 as number | null,
  googleRatingUpdatedAt: null as string | null,
} as const;

export type NavLink = {
  label: string;
  href: string;
  children?: {
    label: string;
    href: string;
  }[];
};

export const navLinks: NavLink[] = [
  { label: "Beranda", href: "/#beranda" },
  {
    label: "Menu",
    href: "/menu",
    children: [
      { label: "Food", href: "/menu#food" },
      { label: "Drink", href: "/menu#drink" },
    ],
  },
];

export const mobileNavLinks: NavLink[] = [
  ...navLinks,
  { label: "Reservasi Tempat", href: "/#reservasi" },
];
