import type { Metadata, Viewport } from "next";
import { Fredoka, Plus_Jakarta_Sans } from "next/font/google";
import { HomeIntro } from "@/components/layout/HomeIntro";
import { siteConfig } from "@/data/site";
import "./globals.css";

const fredoka = Fredoka({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-fredoka",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: "Athera Space — Ruang hangat di Purwokerto",
    template: "%s | Athera Space",
  },
  description: siteConfig.description,
  keywords: [
    "Athera Space",
    "cafe Purwokerto",
    "tempat nongkrong Purwokerto",
    "cafe dekat Unsoed",
    "cafe dekat UMP",
    "working space Purwokerto",
    "coffee shop Purwokerto",
    "nugas di cafe Purwokerto",
  ],
  authors: [{ name: "Athera Space" }],
  creator: "Athera Space",
  openGraph: {
    type: "website",
    locale: "id_ID",
    siteName: "Athera Space",
    title: "Athera Space — Ruang hangat di Purwokerto",
    description: siteConfig.description,
    url: "/",
    images: [
      {
        url: "/images/brand/logo-athera.png",
        width: 1400,
        height: 465,
        alt: "Athera Space by TemanNongkrong",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Athera Space — Ruang hangat di Purwokerto",
    description: siteConfig.description,
    images: ["/images/brand/logo-athera.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#f6eee3",
  colorScheme: "light",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "CafeOrCoffeeShop",
  name: siteConfig.name,
  alternateName: "athera by TemanNongkrong",
  description: siteConfig.description,
  image: `${siteConfig.siteUrl}/images/brand/logo-athera.png`,
  url: siteConfig.siteUrl,
  telephone: "+628164222292",
  priceRange: "Rp",
  servesCuisine: ["Coffee", "Indonesian", "Western", "Snacks"],
  address: {
    "@type": "PostalAddress",
    streetAddress: siteConfig.address.street,
    addressLocality: "Purwokerto Timur",
    addressRegion: "Jawa Tengah",
    postalCode: siteConfig.address.postalCode,
    addressCountry: "ID",
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      opens: siteConfig.hours.opens,
      closes: siteConfig.hours.closes,
    },
  ],
  sameAs: [siteConfig.socials.instagram.url, siteConfig.socials.tiktok.url],
  hasMap: siteConfig.maps.searchUrl,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      data-scroll-behavior="smooth"
      className={`${fredoka.variable} ${jakarta.variable}`}
    >
      <body>
        <a
          href="#konten"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-espresso focus:px-5 focus:py-3 focus:text-[14px] focus:font-semibold focus:text-cream lg:focus:text-[16px]"
        >
          Lewati ke konten
        </a>
        <HomeIntro />
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}

