import type { MenuGroup, MenuItem } from "@/types";

export const nasiGorengKatsuPhoto = {
  id: "nasi-goreng-katsu",
  name: "Nasi Goreng Katsu",
  image: "/images/menu/nasi-goreng-katsu.webp",
  alt: "Nasi Goreng Katsu Athera Space dengan selada dan coleslaw",
};

export const iceChocolatePhoto = {
  id: "ice-chocolate",
  name: "Ice Chocolate",
  image: "/images/menu/ice-chocolate.webp",
  alt: "Ice Chocolate dalam cup Athera Space",
};

export const menuGroups: MenuGroup[] = [
  {
    id: "food",
    label: "Food",
    note: "Dari menu utama sampai camilan ada semuanya.",
    categories: [
      {
        id: "main-course",
        name: "Main Course",
        items: [
          {
            id: "nasi-goreng-katsu",
            name: "Nasi Goreng Katsu",
            description: "Nasi goreng dengan chicken katsu renyah.",
            price: 28000,
            image: nasiGorengKatsuPhoto.image,
          },
          {
            id: "nasi-chicken-teriyaki",
            name: "Nasi Chicken Teriyaki",
            description: "Ayam teriyaki manis gurih dengan nasi.",
            price: 26000,
          },
          {
            id: "nasi-chicken-thai",
            name: "Nasi Chicken Thai",
            description: "Ayam saus Thai pedas manis.",
            price: 27000,
            bestSeller: true,
          },
          {
            id: "ricebowl-beef-bulgogi",
            name: "Ricebowl Beef Bulgogi",
            description: "Beef bulgogi dengan saus manis gurih.",
            price: 33000,
          },
          {
            id: "ricebowl-beef-blackpepper",
            name: "Ricebowl Beef Blackpepper",
            description: "Sapi low fat dengan saus lada hitam.",
            price: 36000,
            bestSeller: true,
          },
          {
            id: "ricebowl-chicken-sambal-matah",
            name: "Ricebowl Chicken Sambal Matah",
            description: "Ayam crispy dengan sambal matah segar.",
            price: 28000,
            bestSeller: true,
          },
          {
            id: "ricebowl-chicken-asam-manis",
            name: "Ricebowl Chicken Asam Manis",
            description: "Ayam crispy dengan saus asam manis.",
            price: 26000,
          },
          {
            id: "chicken-steak",
            name: "Chicken Steak",
            description: "Steak ayam dengan saus spesial.",
            price: 36000,
          },
          {
            id: "beef-steak",
            name: "Beef Steak",
            description: "Steak sapi dengan saus spesial.",
            price: 47000,
          },
          {
            id: "spaghetti-bolognese",
            name: "Spaghetti Bolognese",
            description: "Spaghetti dengan saus daging cincang gurih.",
            price: 36000,
          },
          {
            id: "fettuccine-alfredo",
            name: "Fettuccine Alfredo",
            description: "Pasta creamy dengan chicken steak.",
            price: 40000,
            bestSeller: true,
          },
        ],
      },
      {
        id: "toast",
        name: "Toast",
        items: [
          {
            id: "cream-egg",
            name: "Cream Egg",
            description: "Roti panggang dengan telur creamy.",
            price: 25000,
          },
          {
            id: "hot-tuna-mentai",
            name: "Hot Tuna Mentai",
            description: "Tuna gurih dengan saus mentai.",
            price: 25000,
          },
          {
            id: "chicken-mexican",
            name: "Chicken Mexican",
            description: "Isian ayam dengan cita rasa Mexican.",
            price: 25000,
            bestSeller: true,
          },
          {
            id: "beef-mexican",
            name: "Beef Mexican",
            description: "Isian beef dengan cita rasa Mexican.",
            price: 28000,
          },
        ],
      },
      {
        id: "roti-bakar",
        name: "Roti Bakar",
        items: [
          {
            id: "roti-bakar-keju",
            name: "Roti Bakar Keju",
            description: "Roti panggang dengan keju.",
            price: 18000,
            bestSeller: true,
          },
          {
            id: "roti-bakar-cokelat",
            name: "Roti Bakar Cokelat",
            description: "Roti panggang dengan cokelat lumer.",
            price: 18000,
            bestSeller: true,
          },
          {
            id: "roti-bakar-kacang",
            name: "Roti Bakar Kacang",
            description: "Roti panggang dengan selai kacang.",
            price: 18000,
          },
          {
            id: "roti-bakar-strawberry",
            name: "Roti Bakar Strawberry",
            description: "Roti panggang dengan selai strawberry.",
            price: 18000,
          },
        ],
      },
      {
        id: "indomie",
        name: "Indomie",
        items: [
          {
            id: "indomie-kuah-aja",
            name: "Indomie Kuah Aja",
            description: "Indomie kuah segar.",
            price: 12000,
          },
          {
            id: "indomie-goreng-aja",
            name: "Indomie Goreng Aja",
            description: "Indomie goreng gurih.",
            price: 12000,
          },
          {
            id: "indomie-kuah-telur",
            name: "Indomie Kuah Telur",
            description: "Indomie kuah hangat dengan telur.",
            price: 16000,
          },
          {
            id: "indomie-goreng-telur",
            name: "Indomie Goreng Telur",
            description: "Indomie goreng lengkap dengan telur.",
            price: 16000,
          },
        ],
      },
      {
        id: "snack",
        name: "Snack",
        items: [
          {
            id: "athera-platter",
            name: "Athera Platter",
            description: "Karaage, kentang & sosis.",
            price: 40000,
            bestSeller: true,
          },
          {
            id: "pisang-goreng-keju",
            name: "Pisang Goreng Keju",
            description: "Pisang goreng dengan saus keju.",
            price: 20000,
          },
          {
            id: "pisang-goreng-brown-sugar",
            name: "Pisang Goreng Brown Sugar",
            description: "Pisang goreng dengan gula aren dan keju.",
            price: 23000,
            bestSeller: true,
          },
          {
            id: "french-fries",
            name: "French Fries",
            description: "Kentang goreng renyah dan gurih.",
            price: 18000,
          },
          {
            id: "french-fries-with-sosis",
            name: "French Fries with Sosis",
            description: "Kentang goreng dengan tambahan sosis.",
            price: 21000,
          },
          {
            id: "french-fries-with-onion-ring",
            name: "French Fries with Onion Ring",
            description: "Kentang goreng dengan onion ring renyah.",
            price: 21000,
          },
          {
            id: "fried-enoki",
            name: "Fried Enoki",
            description: "Jamur enoki crispy dan gurih.",
            price: 16000,
          },
          {
            id: "mini-puff",
            name: "Mini Puff",
            description: "Camilan manis isi cokelat.",
            price: 18000,
          },
          {
            id: "tahu-cabe-garam",
            name: "Tahu Cabe Garam",
            description: "Tahu crispy gurih dengan cabai bawang.",
            price: 20000,
          },
        ],
      },
      {
        id: "add-on",
        name: "Tambahan",
        items: [
          {
            id: "mineral-water",
            name: "Mineral Water",
            description: "Air mineral botol.",
            price: 8000,
          },
          {
            id: "es-batu-cup",
            name: "Es Batu + Cup",
            description: "Es batu dalam cup.",
            price: 3000,
          },
          {
            id: "telur",
            name: "Telur",
            description: "Rebus, ceplok, dadar, dan matang atau 1/2 matang.",
            price: 5000,
          },
          {
            id: "nasi-putih",
            name: "Nasi Putih",
            description: "Nasi putih hangat.",
            price: 6000,
          },
          {
            id: "saus-keju",
            name: "Saus Keju",
            description: "Tambahan saus keju creamy.",
            price: 3000,
          },
          {
            id: "sambal-matah",
            name: "Sambal Matah",
            description: "Sambal matah segar.",
            price: 4000,
          },
        ],
      },
    ],
  },
  {
    id: "drink",
    label: "Drink",
    note: "Coffee, Non Coffee, dan Tea tersedia dalam size M/L.",
    categories: [
      {
        id: "hot-drink",
        name: "Hot Drink",
        items: [
          {
            id: "cappuccino",
            name: "Cappuccino",
            description: "Kopi dengan susu yang lembut.",
            price: 18000,
          },
          {
            id: "americano",
            name: "Americano",
            description: "Kopi hitam dengan rasa yang kuat.",
            price: 14000,
          },
          {
            id: "espresso",
            name: "Espresso",
            description: "Kopi pekat dengan aroma khas.",
            price: 13000,
          },
          {
            id: "hazelnut-latte",
            name: "Hazelnut Latte",
            description: "Kopi susu dengan sirup hazelnut.",
            price: 20000,
          },
          {
            id: "vanilla-latte",
            name: "Vanilla Latte",
            description: "Kopi susu dengan manis vanila.",
            price: 20000,
          },
          {
            id: "caramel-latte",
            name: "Caramel Latte",
            description: "Kopi susu dengan rasa karamel.",
            price: 20000,
          },
          {
            id: "hot-chocolate",
            name: "Chocolate",
            description: "Cokelat hangat creamy.",
            price: 20000,
            bestSeller: true,
          },
          {
            id: "hot-matcha",
            name: "Matcha",
            description: "Matcha hangat dengan rasa khas.",
            price: 20000,
          },
          {
            id: "hot-taro",
            name: "Taro",
            description: "Rasa talas hangat yang bikin nagih.",
            price: 20000,
          },
          {
            id: "hot-red-velvet",
            name: "Red Velvet",
            description: "Manisnya red velvet hangat yang pas.",
            price: 20000,
          },
        ],
      },
      {
        id: "coffee",
        name: "Coffee",
        items: [
          {
            id: "ice-kopi-gula-aren",
            name: "Ice Kopi Gula Aren",
            description: "Kopi susu dengan tambahan gula aren.",
            prices: { M: 18000, L: 26000 },
            bestSeller: true,
          },
          {
            id: "ice-americano",
            name: "Ice Americano",
            description: "Kopi hitam dingin yang segar.",
            prices: { M: 18000, L: 24000 },
          },
          {
            id: "pear-shaken-americano",
            name: "Pear Shaken Americano",
            description: "Kopi hitam dengan rasa berry.",
            prices: { M: 24000, L: 30000 },
          },
          {
            id: "ice-cappuccino",
            name: "Ice Cappuccino",
            description: "Kopi susu dingin yang lembut.",
            prices: { M: 20000, L: 26000 },
          },
          {
            id: "ice-double-shaken",
            name: "Ice Double Shaken",
            description: "Kopi diblend dengan sensasi creamy.",
            prices: { M: 23000, L: 29000 },
          },
          {
            id: "ice-hazelnut-latte",
            name: "Ice Hazelnut Latte",
            description: "Kopi susu dengan aroma hazelnut.",
            prices: { M: 25000, L: 31000 },
          },
          {
            id: "ice-vanilla-latte",
            name: "Ice Vanilla Latte",
            description: "Kopi susu dengan sentuhan vanila.",
            prices: { M: 25000, L: 31000 },
          },
          {
            id: "ice-caramel-latte",
            name: "Ice Caramel Latte",
            description: "Kopi susu dengan manis karamel.",
            prices: { M: 25000, L: 31000 },
          },
          {
            id: "ice-berry-coffee-latte",
            name: "Ice Berry Coffee Latte",
            description: "Kopi susu dengan sentuhan berry.",
            prices: { M: 25000, L: 31000 },
          },
          {
            id: "butterscotch",
            name: "Butterscotch",
            description: "Kopi susu dengan rasa buttery caramel.",
            prices: { M: 27000, L: 33000 },
            bestSeller: true,
          },
          {
            id: "ice-matcha-espresso",
            name: "Ice Matcha Espresso",
            description: "Perpaduan matcha dan espresso.",
            prices: { M: 27000, L: 33000 },
          },
          {
            id: "ice-mochacino",
            name: "Ice Mochacino",
            description: "Kopi cokelat dengan susu creamy.",
            prices: { M: 22000, L: 28000 },
          },
        ],
      },
      {
        id: "non-coffee",
        name: "Non Coffee",
        items: [
          {
            id: "ice-chocolate",
            name: "Ice Chocolate",
            description: "Cokelat dingin yang manis dan creamy.",
            prices: { M: 20000, L: 26000 },
            image: iceChocolatePhoto.image,
            bestSeller: true,
          },
          {
            id: "ice-matcha-latte",
            name: "Ice Matcha Latte",
            description: "Matcha susu yang lembut dan creamy.",
            prices: { M: 23000, L: 30000 },
            bestSeller: true,
          },
          {
            id: "ice-taro-latte",
            name: "Ice Taro Latte",
            description: "Taro susu dengan manis yang pas.",
            prices: { M: 22000, L: 28000 },
          },
          {
            id: "ice-red-velvet",
            name: "Ice Red Velvet",
            description: "Red velvet manis dengan susu lembut.",
            prices: { M: 22000, L: 28000 },
          },
          {
            id: "ice-caramel",
            name: "Ice Caramel",
            description: "Manis karamel yang bikin ketagihan.",
            prices: { M: 20000, L: 26000 },
          },
          {
            id: "ice-hazelnut",
            name: "Ice Hazelnut",
            description: "Rasa hazelnut yang manis dan lembut.",
            prices: { M: 20000, L: 26000 },
          },
          {
            id: "ice-vanilla-milk-tea",
            name: "Ice Vanilla Milk Tea",
            description: "Teh susu dengan sentuhan vanila.",
            prices: { M: 22000, L: 28000 },
          },
        ],
      },
      {
        id: "tea",
        name: "Tea",
        items: [
          {
            id: "mix-berry-tea",
            name: "Mix Berry Tea",
            description: "Perpaduan berry yang menyegarkan.",
            prices: { M: 20000, L: 26000 },
            bestSeller: true,
          },
          {
            id: "ice-blackcurrant-tea",
            name: "Ice Blackcurrant Tea",
            description: "Teh dengan rasa blackcurrant.",
            prices: { M: 18000, L: 24000 },
          },
          {
            id: "ice-strawberry-tea",
            name: "Ice Strawberry Tea",
            description: "Teh strawberry yang segar.",
            prices: { M: 18000, L: 24000 },
          },
          {
            id: "blackcurrant-macchiato",
            name: "Blackcurrant Macchiato",
            description: "Teh blackcurrant foam creamy.",
            prices: { M: 22000, L: 28000 },
          },
          {
            id: "strawberry-tea-boba",
            name: "Strawberry Tea Boba",
            description: "Teh strawberry dengan popping boba.",
            prices: { M: 22000, L: 28000 },
          },
          {
            id: "lychee-tea-boba",
            name: "Lychee Tea Boba",
            description: "Teh lychee dengan popping boba.",
            prices: { M: 22000, L: 28000 },
            bestSeller: true,
          },
          {
            id: "mango-tea-boba",
            name: "Mango Tea Boba",
            description: "Teh mangga dengan popping boba.",
            prices: { M: 22000, L: 28000 },
          },
        ],
      },
      {
        id: "mojitos",
        name: "Mojitos",
        items: [
          {
            id: "mojitos-ocean-blue",
            name: "Mojitos Ocean Blue",
            description: "Sensasi soda segar dengan nuansa tropis.",
            price: 24000,
            bestSeller: true,
          },
          {
            id: "mojitos-orange-blue",
            name: "Mojitos Orange Blue",
            description: "Soda dan jeruk dengan sensasi menyegarkan.",
            price: 24000,
          },
          {
            id: "mojitos-lychee",
            name: "Mojitos Lychee",
            description: "Manis lychee yang segar dengan soda.",
            price: 24000,
          },
          {
            id: "mojitos-strawberry",
            name: "Mojitos Strawberry",
            description: "Strawberry manis dengan sensasi soda.",
            price: 24000,
          },
        ],
      },
    ],
  },
];

export const menuCategories = menuGroups.flatMap((group) =>
  group.categories.map((category) => ({
    ...category,
    groupId: group.id,
    groupLabel: group.label,
  })),
);

export const allMenuItems: MenuItem[] = menuGroups.flatMap((group) =>
  group.categories.flatMap((category) => category.items),
);

export const bestSellerItems: MenuItem[] = allMenuItems.filter(
  (item) => item.bestSeller && item.image,
);
