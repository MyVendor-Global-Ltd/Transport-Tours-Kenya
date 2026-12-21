export type Testimonial = {
  id: string;
  name: string;
  origin: string;
  trip: string;
  rating: number;
  quote: string;
};

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "t1",
    name: "Aiko & Hiroshi",
    origin: "Kyoto, Japan",
    trip: "8 Days Kenya Honeymoon",
    rating: 5,
    quote: "From the punctual JKIA pickup to the 4x4 Land Cruiser across the Mara, every detail was handled with quiet precision. We saw the river crossings at golden hour.",
  },
  {
    id: "t2",
    name: "The Patel Family",
    origin: "London, UK",
    trip: "10-Day Safari & Coast",
    rating: 5,
    quote: "Our driver knew every route between Nairobi, Amboseli, and Diani. The children loved the elephant herds beneath Kilimanjaro — and the transfers were seamless.",
  },
  {
    id: "t3",
    name: "Sarah M.",
    origin: "Cape Town, South Africa",
    trip: "Maasai Mara Migration Safari",
    rating: 5,
    quote: "The migration crossing was breathtaking. Our guide positioned us perfectly, and the vehicle was comfortable even on the dustiest tracks.",
  },
  {
    id: "t4",
    name: "Luca & Elena",
    origin: "Florence, Italy",
    trip: "Nairobi & Lake Nakuru Excursion",
    rating: 4,
    quote: "A well-paced day trip from the city. The flamingos at Lake Nakuru were unforgettable, and our chauffeur was punctual and knowledgeable.",
  },
  {
    id: "t5",
    name: "James O.",
    origin: "Nairobi, Kenya",
    trip: "Private Chauffeur — Intercity",
    rating: 5,
    quote: "Reliable, clean vehicles and drivers who know the roads. I book TTK for every work trip between Nairobi and Mombasa.",
  },
];

export const TESTIMONIALS_META = {
  rating: 4.9,
  reviewCount: 312,
  platform: "TripAdvisor",
  label: "Verified traveller reviews",
};
