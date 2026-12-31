import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { Atmosphere } from "@/components/sections/Atmosphere";
import { MenuTeaser } from "@/components/sections/MenuTeaser";
import { Reviews } from "@/components/sections/Reviews";
import { Reservation } from "@/components/sections/Reservation";
import { getPublished, publicMenu } from "@/lib/server/content";
import { homepageHero } from "@/data/homepage";

export const metadata: Metadata = {
  title: { absolute: "Athera Space" },
};

export default async function Home() {
  const [homepage, menu] = await Promise.all([getPublished("beranda"), getPublished("menu")]);
  const [food, drink] = publicMenu(menu);
  const feature = (group: typeof food, id: string) => {
    const withPhotos = group.categories.flatMap(({ items }) => items).filter((item) => item.image && item.available !== false);
    return withPhotos.find((item) => item.id === id) ?? withPhotos[0];
  };
  return (
    <>
      <Navbar />
      <main id="konten">
        <Hero {...homepageHero} />
        <Atmosphere photos={homepage.rooms} />
        <MenuTeaser food={feature(food, homepage.foodFeature)} drink={feature(drink, homepage.drinkFeature)} />
        <Reservation hours={homepage.hours} />
        <Reviews />
      </main>
      <Footer hours={homepage.hours} />
    </>
  );
}
