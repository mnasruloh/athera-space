import type { PromoPost } from "@/lib/content-schema";

export const promoPosts: PromoPost[] = [
  {
    id: "bundling-deals",
    title: "Bundling Deals",
    caption: "Go grab yours ✨ See you at Athera!",
    date: "12 Desember",
    slides: [
      {
        image: "/images/promo/bundling-deals.jpg",
        title: "Sampul promo",
        alt: "Bundling Deals Athera Space, setiap hari pukul 10.00–15.00.",
      },
      {
        image: "/images/promo/bundle-a.jpg",
        title: "Bundle A",
        alt: "Bundle A, Rp46.000. Ricebowl Chicken Thai atau Sambal Matah dengan satu pilihan mojito.",
      },
      {
        image: "/images/promo/bundle-b.jpg",
        title: "Bundle B",
        alt: "Bundle B, Rp36.000. Toast Cream Egg, Hot Tuna Mentai, atau Chicken Mexican dengan Ice Salted Caramel.",
      },
      {
        image: "/images/promo/bundle-c.jpg",
        title: "Bundle C",
        alt: "Bundle C, Rp53.000. Pisang Goreng Brown Sugar, Blackcurrant atau Strawberry Tea, dan Es Kopi Susu atau Americano.",
      },
    ],
  },
];
