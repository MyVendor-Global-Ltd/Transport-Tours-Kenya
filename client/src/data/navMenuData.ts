export type NavCategoryId =
  | "safari-packages"
  | "transport-transfers"
  | "coastal-beach"
  | "day-trips"
  | "seasonal-migration";

export type NavItem = {
  id: string;
  title: string;
  subtitle?: string;
  href: string;
  image: string;
  imageAlt: string;
  imageCredit: string;
};

export type NavCategory = {
  id: NavCategoryId;
  title: string;
  description: string;
  items: NavItem[];
  viewAll: { label: string; href: string };
};

export const NAV_MENU_DATA: NavCategory[] = [
  {
    id: "safari-packages",
    title: "Safari Packages",
    description: "Maasai Mara, Amboseli, Tsavo, Samburu and beyond.",
    items: [
      {
        id: "maasai-mara-safari",
        title: "Kichwa Tembo Mara",
        subtitle: "4-day sample package",
        href: "/signature-safaris#maasai-mara",
        image: "https://images.unsplash.com/photo-1546519638-68e109498ee3?w=400&q=80",
        imageAlt: "Maasai Mara safari landscape",
        imageCredit: "Luke Michael / Pexels",
      },
      {
        id: "amboseli-safari",
        title: "Amboseli Elephant Safari",
        subtitle: "Kilimanjaro views",
        href: "/?journey=Amboseli%20Elephant%20Safari#enquire",
        image: "https://images.unsplash.com/photo-1516244770380-3999616231e1?w=400&q=80",
        imageAlt: "Elephants with Mount Kilimanjaro",
        imageCredit: "Mikhail Nilov / Pexels",
      },
      {
        id: "tsavo-safari",
        title: "Tsavo East & West",
        subtitle: "Red-dust elephants",
        href: "/?journey=Tsavo%20East%20%26%20West#enquire",
        image: "https://images.unsplash.com/photo-1533234433371-2a20e2a4c872?w=400&q=80",
        imageAlt: "Tsavo savanna landscape",
        imageCredit: "Thomas Lipke / Unsplash",
      },
      {
        id: "samburu-safari",
        title: "Samburu Reserve",
        subtitle: "Northern frontier",
        href: "/?journey=Samburu%20Reserve#enquire",
        image: "https://images.unsplash.com/photo-1516483638261-f4dbaf036963?w=400&q=80",
        imageAlt: "Samburu wildlife reserve",
        imageCredit: "David Clode / Unsplash",
      },
    ],
    viewAll: { label: "View All Safari Packages →", href: "/signature-safaris" },
  },
  {
    id: "transport-transfers",
    title: "Transport & Transfers",
    description: "Airport pickups, 4x4 hire, SGR, and private chauffeur.",
    items: [
      {
        id: "airport-transfer",
        title: "JKIA Airport Transfer",
        subtitle: "Nairobi arrivals",
        href: "/#services",
        image: "https://images.unsplash.com/photo-1522202177081-d4107c63e3e5?w=400&q=80",
        imageAlt: "Airport transfer vehicle",
        imageCredit: "Zak H / Pexels",
      },
      {
        id: "land-cruiser-hire",
        title: "4x4 Land Cruiser Hire",
        subtitle: "Self-drive safari",
        href: "/#services",
        image: "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?w=400&q=80",
        imageAlt: "4x4 Land Cruiser on safari track",
        imageCredit: "Vladislav Klapin / Unsplash",
      },
      {
        id: "sgr-transfer",
        title: "SGR Train Transfer",
        subtitle: "Nairobi to Mombasa",
        href: "/#services",
        image: "https://images.unsplash.com/photo-1436491865332-7a61a1d0c095?w=400&q=80",
        imageAlt: "SGR train Kenya",
        imageCredit: "Pexels",
      },
      {
        id: "private-chauffeur",
        title: "Private Chauffeur",
        subtitle: "City & intercity",
        href: "/#services",
        image: "https://images.unsplash.com/photo-1552518517-7235132d6675?w=400&q=80",
        imageAlt: "Private chauffeur vehicle",
        imageCredit: "Pexels",
      },
    ],
    viewAll: { label: "View All Transport Options →", href: "/#services" },
  },
  {
    id: "coastal-beach",
    title: "Coastal & Beach Holidays",
    description: "Diani, Watamu, Mombasa, and Lamu.",
    items: [
      {
        id: "diani-beach",
        title: "Diani Beach",
        subtitle: "Turquoise waters",
        href: "/?journey=Diani%20Beach#enquire",
        image: "https://images.unsplash.com/photo-1519050267548-a6f09843863c?w=400&q=80",
        imageAlt: "Diani Beach coastline",
        imageCredit: "Pexels",
      },
      {
        id: "watamu",
        title: "Watamu Marine",
        subtitle: "Snorkelling & diving",
        href: "/signature-safaris#day-9",
        image: "https://images.unsplash.com/photo-1544525547-d952002099bd?w=400&q=80",
        imageAlt: "Watamu beach and ocean",
        imageCredit: "Pexels",
      },
      {
        id: "mombasa",
        title: "Mombasa Old Town",
        subtitle: "Swahili heritage",
        href: "/?journey=Mombasa%20Old%20Town#enquire",
        image: "https://images.unsplash.com/photo-1527855727691-2b79f992c9c3?w=400&q=80",
        imageAlt: "Mombasa Old Town streets",
        imageCredit: "Pexels",
      },
      {
        id: "lamu",
        title: "Lamu Island",
        subtitle: "Heritage & dhows",
        href: "/?journey=Lamu%20Island#enquire",
        image: "https://images.unsplash.com/photo-1516483638261-f4dbaf036963?w=400&q=80",
        imageAlt: "Lamu Island coastline",
        imageCredit: "David Clode / Unsplash",
      },
    ],
    viewAll: { label: "View All Coastal Holidays →", href: "/?journey=Diani%20Beach#enquire" },
  },
  {
    id: "day-trips",
    title: "Day Trips & Excursions",
    description: "Nairobi National Park, Lake Nakuru, Hell's Gate.",
    items: [
      {
        id: "nairobi-national-park",
        title: "Nairobi National Park",
        subtitle: "Half-day safari",
        href: "/day-excursions",
        image: "https://images.unsplash.com/photo-1546519638-68e109498ee3?w=400&q=80",
        imageAlt: "Nairobi National Park wildlife",
        imageCredit: "Luke Michael / Pexels",
      },
      {
        id: "lake-nakuru",
        title: "Lake Nakuru",
        subtitle: "Flamingo sanctuary",
        href: "/signature-safaris#day-6",
        image: "https://images.unsplash.com/photo-1516483638261-f4dbaf036963?w=400&q=80",
        imageAlt: "Lake Nakuru flamingos",
        imageCredit: "David Clode / Unsplash",
      },
      {
        id: "hells-gate",
        title: "Hell's Gate National Park",
        subtitle: "Cycling & hiking",
        href: "/?journey=Hell%27s%20Gate#enquire",
        image: "https://images.unsplash.com/photo-1533234433371-2a20e2a4c872?w=400&q=80",
        imageAlt: "Hell's Gate gorge",
        imageCredit: "Thomas Lipke / Unsplash",
      },
    ],
    viewAll: { label: "View All Day Trips →", href: "/day-excursions" },
  },
  {
    id: "seasonal-migration",
    title: "Seasonal & Migration Specials",
    description: "Great Migration, calving season, and green-season birding.",
    items: [
      {
        id: "great-migration",
        title: "Great Migration",
        subtitle: "July – October",
        href: "/kenya-travel-guide",
        image: "https://images.unsplash.com/photo-1546519638-68e109498ee3?w=400&q=80",
        imageAlt: "Wildebeest migration Mara River",
        imageCredit: "Luke Michael / Pexels",
      },
      {
        id: "calving-season",
        title: "Wildebeest Calving",
        subtitle: "January – February",
        href: "/kenya-travel-guide",
        image: "https://images.unsplash.com/photo-1516244770380-3999616231e1?w=400&q=80",
        imageAlt: "Wildebeest calves on plains",
        imageCredit: "Mikhail Nilov / Pexels",
      },
      {
        id: "green-season",
        title: "Green Season Birding",
        subtitle: "March – May",
        href: "/kenya-travel-guide",
        image: "https://images.unsplash.com/photo-1533234433371-2a20e2a4c872?w=400&q=80",
        imageAlt: "Lush green season landscape",
        imageCredit: "Thomas Lipke / Unsplash",
      },
    ],
    viewAll: { label: "View All Seasonal Specials →", href: "/kenya-travel-guide" },
  },
];

export const NAV_CATEGORY_IDS: NavCategoryId[] = NAV_MENU_DATA.map(c => c.id);
