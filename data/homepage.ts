import type { HomepageContent } from "@/lib/content-schema";
import { roomPhotos } from "@/data/facilities";
import { iceChocolatePhoto, nasiGorengKatsuPhoto } from "@/data/menu";
import { siteConfig } from "@/data/site";

export const homepageHero = {
  title: "Selamat Datang di Athera Space!",
  tagline: "Ruang yang bikin betah, bukan cuma singgah.",
};

export const homepageContent: HomepageContent = {
  hours: { opens: siteConfig.hours.opens, closes: siteConfig.hours.closes },
  foodFeature: nasiGorengKatsuPhoto.id,
  drinkFeature: iceChocolatePhoto.id,
  rooms: roomPhotos,
};
