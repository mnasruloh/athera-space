export type MenuPriceMap = {
  M: number;
  L: number;
};

export type MenuItem = {
  id: string;
  name: string;
  description: string;
  price?: number;
  prices?: MenuPriceMap;
  image?: string;
  bestSeller?: boolean;
};

export type MenuCategory = {
  id: string;
  name: string;
  items: MenuItem[];
};

export type MenuGroupId = "food" | "drink";

export type MenuGroup = {
  id: MenuGroupId;
  label: string;
  eyebrow: string;
  description: string;
  categories: MenuCategory[];
  priceNote?: string;
};

export type Review = {
  name: string;
  quote: string;
  source: string;
};

export type FacilityIcon =
  | "wind"
  | "cigarette-off"
  | "cigarette"
  | "trees"
  | "wifi"
  | "plug"
  | "car";

export type Facility = {
  label: string;
  icon: FacilityIcon;
};

export type RoomPhoto = {
  id: string;
  label: string;
  caption: string;
  image: string;
  alt: string;
};

export type FeedbackValues = {
  nama: string;
  kontak?: string;
  rating: number;
  pesan: string;
};
