export type Season = "lush" | "golden" | "transition";

export type RegionId =
  | "maasai-mara"
  | "amboseli-tsavo"
  | "kenyan-coast"
  | "mount-kenya";

export type SeasonalState = {
  season: Season;
  color: string;
  gradient: string;
  label: string;
  description: string;
};

export type PeakWindow = {
  id: string;
  months: number[];
  label: string;
  trigger: string;
  landscape: string;
  cta: string;
  image: string;
  video?: string;
  imageAlt: string;
  imageCredit: string;
};

export type RegionData = {
  id: RegionId;
  name: string;
  tagline: string;
  summary: string;
  monthly: Record<number, SeasonalState>;
  peaks: PeakWindow[];
  heroImage: string;
  heroVideo?: string;
  heroCredit: string;
};

export const KENYA_SEASONAL_DATA: RegionData[] = [
  {
    id: "maasai-mara",
    name: "Maasai Mara & Rift Valley",
    tagline: "Great Migration heartland",
    summary:
      "Rolling savanna dotted with acacia, the Mara River, and the escarpment of the Great Rift Valley. The aerial view shifts from golden dry plains to lush emerald after the rains.",
    monthly: {
      0: {
        season: "golden",
        color: "#b4844c",
        gradient: "linear-gradient(135deg, #d9a452 0%, #8d623a 100%)",
        label: "Short Dry",
        description: "Sun-baked amber plains, wildlife gathering at waterholes.",
      },
      1: {
        season: "golden",
        color: "#b4844c",
        gradient: "linear-gradient(135deg, #d9a452 0%, #8d623a 100%)",
        label: "Short Dry",
        description: "Golden savanna, clear skies, excellent big-cat visibility.",
      },
      2: {
        season: "transition",
        color: "#6b8e5a",
        gradient: "linear-gradient(135deg, #a8c68e 0%, #5a7346 100%)",
        label: "Pre-Rains",
        description: "First clouds gather, grass begins to green, anticipation builds.",
      },
      3: {
        season: "lush",
        color: "#2d6a4f",
        gradient: "linear-gradient(135deg, #52b788 0%, #1b4332 100%)",
        label: "Long Rains",
        description: "Lush emerald greenery, full rivers, dramatic storm skies.",
      },
      4: {
        season: "lush",
        color: "#2d6a4f",
        gradient: "linear-gradient(135deg, #52b788 0%, #1b4332 100%)",
        label: "Long Rains",
        description: "Thriving foliage, full waterways, moody aerial light.",
      },
      5: {
        season: "lush",
        color: "#2d6a4f",
        gradient: "linear-gradient(135deg, #52b788 0%, #1b4332 100%)",
        label: "Long Rains",
        description: "Verdant landscape, swollen rivers, dramatic cloud formations.",
      },
      6: {
        season: "transition",
        color: "#6b8e5a",
        gradient: "linear-gradient(135deg, #a8c68e 0%, #5a7346 100%)",
        label: "Dry Transition",
        description: "Grass begins to thin, migration herds move northward.",
      },
      7: {
        season: "golden",
        color: "#b4844c",
        gradient: "linear-gradient(135deg, #d9a452 0%, #8d623a 100%)",
        label: "Long Dry",
        description: "Golden plains, Mara River crossings, peak wildlife viewing.",
      },
      8: {
        season: "golden",
        color: "#b4844c",
        gradient: "linear-gradient(135deg, #d9a452 0%, #8d623a 100%)",
        label: "Long Dry",
        description: "Sun-baked savanna, big cats around waterholes, clear skies.",
      },
      9: {
        season: "golden",
        color: "#b4844c",
        gradient: "linear-gradient(135deg, #d9a452 0%, #8d623a 100%)",
        label: "Long Dry",
        description: "Dry plains, excellent visibility, migration in full swing.",
      },
      10: {
        season: "transition",
        color: "#6b8e5a",
        gradient: "linear-gradient(135deg, #a8c68e 0%, #5a7346 100%)",
        label: "Short Rains Begin",
        description: "First short rains, landscape softening, new grass emerging.",
      },
      11: {
        season: "lush",
        color: "#2d6a4f",
        gradient: "linear-gradient(135deg, #52b788 0%, #1b4332 100%)",
        label: "Short Rains",
        description: "Lush greenery returns, full rivers, dramatic skies.",
      },
    },
    peaks: [
      {
        id: "mara-river-crossings",
        months: [6, 7, 8, 9],
        label: "Great Wildebeest Migration",
        trigger:
          "The Great Wildebeest Migration & Mara River Crossings — millions of wildebeest and zebras crossing the crocodile-filled Mara River.",
        landscape:
          "Low grass for easy big-cat spotting, dusty golden plains, dramatic river-crossing scenes from the air.",
        cta: "View Mara Safari & Transfer Packages",
        image:
          "https://images.unsplash.com/photo-1546519638-68e109498ee3?w=800&q=80",
        video:
          "https://videos.pexels.com/video-files/855545/855545-hd_1920_1080_25fps.mp4",
        imageAlt: "Wildebeest migration crossing the Mara River",
        imageCredit: "Luke Michael / Pexels",
      },
      {
        id: "mara-calving",
        months: [0, 1],
        label: "Wildebeest Calving Season",
        trigger:
          "Wildebeest Calving Season — thousands of calves born on the southern plains, predators close behind.",
        landscape:
          "Golden short-grass plains, tender new life, high predator activity around the herds.",
        cta: "Book 4x4 Transport for Calving Season",
        image:
          "https://images.unsplash.com/photo-1516244770380-3999616231e1?w=800&q=80",
        imageAlt: "Wildebeest calves on the savanna",
        imageCredit: "Mikhail Nilov / Pexels",
      },
    ],
    heroImage:
      "https://images.unsplash.com/photo-1533234433371-2a20e2a4c872?w=1200&q=80",
    heroCredit: "Thomas Lipke / Unsplash",
  },
  {
    id: "amboseli-tsavo",
    name: "Amboseli & Tsavo",
    tagline: "Elephants beneath Kilimanjaro",
    summary:
      "Vast open plains with Mount Kilimanjaro rising on the horizon, red-dust elephants, and acacia woodlands. Aerial views range from golden dust to post-rain green.",
    monthly: {
      0: {
        season: "golden",
        color: "#b4844c",
        gradient: "linear-gradient(135deg, #d9a452 0%, #8d623a 100%)",
        label: "Short Dry",
        description: "Clear Kilimanjaro views, dusty red elephants, golden plains.",
      },
      1: {
        season: "golden",
        color: "#b4844c",
        gradient: "linear-gradient(135deg, #d9a452 0%, #8d623a 100%)",
        label: "Short Dry",
        description: "Sun-baked earth, prime mountain visibility, elephant herds.",
      },
      2: {
        season: "transition",
        color: "#6b8e5a",
        gradient: "linear-gradient(135deg, #a8c68e 0%, #5a7346 100%)",
        label: "Pre-Rains",
        description: "Clouds gathering over Kilimanjaro, first green shoots.",
      },
      3: {
        season: "lush",
        color: "#2d6a4f",
        gradient: "linear-gradient(135deg, #52b788 0%, #1b4332 100%)",
        label: "Long Rains",
        description: "Lush swamps and marshes, Kilimanjaro often veiled in rain clouds.",
      },
      4: {
        season: "lush",
        color: "#2d6a4f",
        gradient: "linear-gradient(135deg, #52b788 0%, #1b4332 100%)",
        label: "Long Rains",
        description: "Verdant wetlands, full waterholes, dramatic aerial light.",
      },
      5: {
        season: "lush",
        color: "#2d6a4f",
        gradient: "linear-gradient(135deg, #52b788 0%, #1b4332 100%)",
        label: "Long Rains",
        description: "Green season, thriving vegetation, moody skies over the plains.",
      },
      6: {
        season: "transition",
        color: "#6b8e5a",
        gradient: "linear-gradient(135deg, #a8c68e 0%, #5a7346 100%)",
        label: "Dry Transition",
        description: "Grass thinning, mountain views returning, elephants congregating.",
      },
      7: {
        season: "golden",
        color: "#b4844c",
        gradient: "linear-gradient(135deg, #d9a452 0%, #8d623a 100%)",
        label: "Long Dry",
        description: "Golden dust, crystal-clear Kilimanjaro, prime elephant viewing.",
      },
      8: {
        season: "golden",
        color: "#b4844c",
        gradient: "linear-gradient(135deg, #d9a452 0%, #8d623a 100%)",
        label: "Long Dry",
        description: "Sun-baked plains, red-dust elephants, perfect mountain photography.",
      },
      9: {
        season: "golden",
        color: "#b4844c",
        gradient: "linear-gradient(135deg, #d9a452 0%, #8d623a 100%)",
        label: "Long Dry",
        description: "Dry savanna, unobstructed Kilimanjaro views, wildlife at waterholes.",
      },
      10: {
        season: "transition",
        color: "#6b8e5a",
        gradient: "linear-gradient(135deg, #a8c68e 0%, #5a7346 100%)",
        label: "Short Rains Begin",
        description: "First rains soften the dust, landscape beginning to green.",
      },
      11: {
        season: "lush",
        color: "#2d6a4f",
        gradient: "linear-gradient(135deg, #52b788 0%, #1b4332 100%)",
        label: "Short Rains",
        description: "Lush greenery returns, full swamps, dramatic cloud formations.",
      },
    },
    peaks: [
      {
        id: "kilimanjaro-views",
        months: [6, 7, 8, 9, 10],
        label: "Prime Kilimanjaro Visibility",
        trigger:
          "Prime Kilimanjaro Visibility & Elephant Herds — clear, cloud-free views of Africa's highest peak with large elephant herds in the foreground.",
        landscape:
          "Crystal-clear mountain views, red-dust elephants against golden plains, iconic aerial compositions.",
        cta: "Book Amboseli Safari & Transfer",
        image:
          "https://images.unsplash.com/photo-1546519638-68e109498ee3?w=800&q=80",
        video:
          "https://videos.pexels.com/video-files/4514/4514-hd_1920_1080_25fps.mp4",
        imageAlt: "Elephants with Mount Kilimanjaro in the background",
        imageCredit: "Thomas Lipke / Unsplash",
      },
    ],
    heroImage:
      "https://images.unsplash.com/photo-1516244770380-3999616231e1?w=1200&q=80",
    heroCredit: "Mikhail Nilov / Pexels",
  },
  {
    id: "kenyan-coast",
    name: "Kenyan Coast (Diani, Mombasa, Watamu)",
    tagline: "Turquoise Indian Ocean",
    summary:
      "Palm-fringed white sands, turquoise water, and coral reefs. The coast stays warm year-round, with the best diving and whale-shark windows in the dry months.",
    monthly: {
      0: {
        season: "golden",
        color: "#d9a452",
        gradient: "linear-gradient(135deg, #f4d03f 0%, #b4844c 100%)",
        label: "Short Dry",
        description: "Calm turquoise waters, sunny beaches, ideal diving conditions.",
      },
      1: {
        season: "golden",
        color: "#d9a452",
        gradient: "linear-gradient(135deg, #f4d03f 0%, #b4844c 100%)",
        label: "Short Dry",
        description: "Warm ocean, clear visibility, perfect coastal weather.",
      },
      2: {
        season: "transition",
        color: "#6b8e5a",
        gradient: "linear-gradient(135deg, #a8c68e 0%, #5a7346 100%)",
        label: "Pre-Rains",
        description: "Building humidity, occasional showers, warm seas.",
      },
      3: {
        season: "lush",
        color: "#2d6a4f",
        gradient: "linear-gradient(135deg, #52b788 0%, #1b4332 100%)",
        label: "Long Rains",
        description: "Lush coastal greenery, heavier rains, dramatic ocean skies.",
      },
      4: {
        season: "lush",
        color: "#2d6a4f",
        gradient: "linear-gradient(135deg, #52b788 0%, #1b4332 100%)",
        label: "Long Rains",
        description: "Verdant coast, full rivers meeting the sea, moody light.",
      },
      5: {
        season: "lush",
        color: "#2d6a4f",
        gradient: "linear-gradient(135deg, #52b788 0%, #1b4332 100%)",
        label: "Long Rains",
        description: "Green season along the shore, dramatic cloud formations over the ocean.",
      },
      6: {
        season: "transition",
        color: "#6b8e5a",
        gradient: "linear-gradient(135deg, #a8c68e 0%, #5a7346 100%)",
        label: "Dry Transition",
        description: "Rains easing, seas calming, diving conditions improving.",
      },
      7: {
        season: "golden",
        color: "#d9a452",
        gradient: "linear-gradient(135deg, #f4d03f 0%, #b4844c 100%)",
        label: "Long Dry",
        description: "Golden beaches, turquoise water, prime whale-shark season.",
      },
      8: {
        season: "golden",
        color: "#d9a452",
        gradient: "linear-gradient(135deg, #f4d03f 0%, #b4844c 100%)",
        label: "Long Dry",
        description: "Sunny coast, calm seas, excellent diving and snorkeling.",
      },
      9: {
        season: "golden",
        color: "#d9a452",
        gradient: "linear-gradient(135deg, #f4d03f 0%, #b4844c 100%)",
        label: "Long Dry",
        description: "Clear turquoise waters, ideal beach and marine conditions.",
      },
      10: {
        season: "transition",
        color: "#6b8e5a",
        gradient: "linear-gradient(135deg, #a8c68e 0%, #5a7346 100%)",
        label: "Short Rains Begin",
        description: "First short rains, warm ocean, occasional showers.",
      },
      11: {
        season: "lush",
        color: "#2d6a4f",
        gradient: "linear-gradient(135deg, #52b788 0%, #1b4332 100%)",
        label: "Short Rains",
        description: "Lush coastal greenery, warm seas, dramatic skies.",
      },
    },
    peaks: [
      {
        id: "whale-shark",
        months: [6, 7, 8, 9, 10],
        label: "Whale Shark & Diving Season",
        trigger:
          "Whale Shark & Diving Season — calm turquoise waters and peak visibility for diving, snorkeling, and whale-shark encounters.",
        landscape:
          "Calm turquoise ocean, clear underwater visibility, white-sand beaches, coral reefs teeming with life.",
        cta: "Book Coastal Transport & Diving Packages",
        image:
          "https://images.unsplash.com/photo-1544546571-9c2a3f99b1a1?w=800&q=80",
        video:
          "https://videos.pexels.com/video-files/3178/3178-hd_1920_1080_25fps.mp4",
        imageAlt: "Turquoise Kenyan coast with palm trees",
        imageCredit: "Pixabay / Pexels",
      },
    ],
    heroImage:
      "https://images.unsplash.com/photo-1544546571-9c2a3f99b1a1?w=1200&q=80",
    heroCredit: "Pixabay / Pexels",
  },
  {
    id: "mount-kenya",
    name: "Mount Kenya & Laikipia",
    tagline: "Highlands & conservancies",
    summary:
      "Cool highland air, forested slopes, and open conservancy plains. Aerial views shift from misty green forests to golden highland grasslands.",
    monthly: {
      0: {
        season: "golden",
        color: "#b4844c",
        gradient: "linear-gradient(135deg, #d9a452 0%, #8d623a 100%)",
        label: "Short Dry",
        description: "Clear mountain views, golden highland grass, cool dry air.",
      },
      1: {
        season: "golden",
        color: "#b4844c",
        gradient: "linear-gradient(135deg, #d9a452 0%, #8d623a 100%)",
        label: "Short Dry",
        description: "Sun-baked highlands, excellent trekking conditions, clear skies.",
      },
      2: {
        season: "transition",
        color: "#6b8e5a",
        gradient: "linear-gradient(135deg, #a8c68e 0%, #5a7346 100%)",
        label: "Pre-Rains",
        description: "Mist gathering on the slopes, first green shoots in the forests.",
      },
      3: {
        season: "lush",
        color: "#2d6a4f",
        gradient: "linear-gradient(135deg, #52b788 0%, #1b4332 100%)",
        label: "Long Rains",
        description: "Misty emerald forests, full mountain streams, dramatic highland light.",
      },
      4: {
        season: "lush",
        color: "#2d6a4f",
        gradient: "linear-gradient(135deg, #52b788 0%, #1b4332 100%)",
        label: "Long Rains",
        description: "Verdant highlands, thriving vegetation, moody aerial views.",
      },
      5: {
        season: "lush",
        color: "#2d6a4f",
        gradient: "linear-gradient(135deg, #52b788 0%, #1b4332 100%)",
        label: "Long Rains",
        description: "Green season, misty peaks, full rivers and waterfalls.",
      },
      6: {
        season: "transition",
        color: "#6b8e5a",
        gradient: "linear-gradient(135deg, #a8c68e 0%, #5a7346 100%)",
        label: "Dry Transition",
        description: "Mist clearing, mountain views returning, grass beginning to golden.",
      },
      7: {
        season: "golden",
        color: "#b4844c",
        gradient: "linear-gradient(135deg, #d9a452 0%, #8d623a 100%)",
        label: "Long Dry",
        description: "Golden highland plains, clear Mount Kenya views, prime trekking.",
      },
      8: {
        season: "golden",
        color: "#b4844c",
        gradient: "linear-gradient(135deg, #d9a452 0%, #8d623a 100%)",
        label: "Long Dry",
        description: "Sun-baked highlands, crystal-clear mountain vistas, conservancy wildlife.",
      },
      9: {
        season: "golden",
        color: "#b4844c",
        gradient: "linear-gradient(135deg, #d9a452 0%, #8d623a 100%)",
        label: "Long Dry",
        description: "Dry highland grass, unobstructed views, excellent photography conditions.",
      },
      10: {
        season: "transition",
        color: "#6b8e5a",
        gradient: "linear-gradient(135deg, #a8c68e 0%, #5a7346 100%)",
        label: "Short Rains Begin",
        description: "First rains soften the highlands, mist returning to the slopes.",
      },
      11: {
        season: "lush",
        color: "#2d6a4f",
        gradient: "linear-gradient(135deg, #52b788 0%, #1b4332 100%)",
        label: "Short Rains",
        description: "Lush highland greenery, misty forests, dramatic mountain light.",
      },
    },
    peaks: [
      {
        id: "mount-kenya-trekking",
        months: [6, 7, 8, 9],
        label: "Prime Mount Kenya Trekking",
        trigger:
          "Prime Mount Kenya Trekking & Highland Wildlife — clear mountain views, dry trails, and conservancy game viewing.",
        landscape:
          "Clear mountain vistas, golden highland grasslands, misty forest slopes, cool clear air.",
        cta: "Book Highland Transport & Trekking",
        image:
          "https://images.unsplash.com/photo-1546519638-68e109498ee3?w=800&q=80",
        imageAlt: "Mount Kenya highlands and conservancy",
        imageCredit: "Thomas Lipke / Unsplash",
      },
    ],
    heroImage:
      "https://images.unsplash.com/photo-1546519638-68e109498ee3?w=1200&q=80",
    heroCredit: "Thomas Lipke / Unsplash",
  },
] as const;

export const MONTH_NAMES = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
] as const;

export const MONTH_SHORT = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
] as const;

export const SEASON_LABELS: Record<Season, { label: string; description: string }> = {
  lush: {
    label: "Lush Green — Rainy Season",
    description: "Thriving greenery, full rivers, dramatic skies",
  },
  golden: {
    label: "Golden Savanna — Dry Season",
    description: "Sun-baked plains, wildlife at waterholes, clear skies",
  },
  transition: {
    label: "Transition — Shoulder Weeks",
    description: "Shifting landscape between wet and dry",
  },
};

export const REGION_COLORS: Record<RegionId, string> = {
  "maasai-mara": "#ef6b4a",
  "amboseli-tsavo": "#193d34",
  "kenyan-coast": "#0f766e",
  "mount-kenya": "#7c3aed",
};

export function getRegionById(id: RegionId): RegionData | undefined {
  return KENYA_SEASONAL_DATA.find(r => r.id === id);
}

export function getSeasonalState(
  region: RegionData,
  monthIndex: number
): SeasonalState {
  return region.monthly[monthIndex];
}

export function getPeaksForMonth(
  region: RegionData,
  monthIndex: number
): PeakWindow[] {
  return region.peaks.filter(p => p.months.includes(monthIndex));
}
