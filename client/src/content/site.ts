// All page content lives here (and in pdf.json), so a CMS can replace this module later.
// Prices, inclusions, descriptions and itineraries come word for word from the client's PDF (pdf.json).
// Strings marked `draft` are short placeholders for the client to replace: no SEO copy is written here.
import pdf from "./pdf.json";
import images from "./images.json";

export type ImageName = (typeof images)[number]["name"] | "farm" | "jkia";
export const imageCredits = images;

export const company = {
  name: "Transport & Tours Kenya",
  email: "hello@transporttourskenya.com", // to be confirmed by the client
  phone: "",
  whatsapp: "", // digits only, with country code
  address: "Nairobi, Kenya",
  socials: [] as { label: string; url: string }[],
  paymentMethods: [] as string[],
  licences: [] as string[],
};

export type Service = { slug: string; title: string; image: ImageName; summary: string };
export const services: Service[] = [
  { slug: "airport-transfers", title: "Airport Transfers", image: "terminal", summary: "Pick-up and drop-off between the airport and where you are staying." },
  { slug: "corporate-travel", title: "Corporate Travel", image: "city", summary: "Transport for meetings, visiting teams and business programmes." },
  { slug: "weddings-and-events", title: "Weddings and Events", image: "wedding", summary: "Vehicles for the couple, the guests and the day’s schedule." },
  { slug: "long-distance-intercity", title: "Long-Distance and Intercity", image: "highway", summary: "Road journeys between Kenya’s towns and regions." },
  { slug: "vehicle-hire", title: "Vehicle Hire", image: "hire", summary: "Vehicles for your own dates and route." },
];

export type Destination = { slug: string; name: string; region: string; image: ImageName; summary: string; links: { label: string; href: string }[] };
const mara = { label: "Maasai Mara: Kichwa Tembo", href: "/safaris/maasai-mara-kichwa-tembo" };
const magical = { label: "Magical Kenya: 13 days", href: "/safaris/magical-kenya-13-days" };
export const destinations: Destination[] = [
  { slug: "maasai-mara", name: "Maasai Mara", region: "South-west Kenya", image: "balloon", summary: "Open plains, game drives and the season of the Great Migration.", links: [mara, magical] },
  { slug: "nairobi", name: "Nairobi", region: "The capital", image: "skyline", summary: "A national park on the edge of the city, museums and wildlife centres.", links: [{ label: "Day excursions", href: "/day-excursions" }, magical] },
  { slug: "lake-nakuru", name: "Lake Nakuru", region: "Rift Valley", image: "nakuru", summary: "A lake park with rhinos, lions and birdlife.", links: [magical] },
  { slug: "laikipia", name: "Ol Pejeta & Mount Kenya", region: "Laikipia", image: "rhinos", summary: "Rhino conservancy country below Mount Kenya.", links: [magical] },
  { slug: "watamu", name: "Watamu", region: "Indian Ocean coast", image: "beach", summary: "White sand, dhow sailing and a marine park.", links: [magical] },
  { slug: "limuru", name: "Limuru tea country", region: "Highlands", image: "teafarm", summary: "Tea estates a day trip away from Nairobi.", links: [{ label: "Kiambethu Tea Farm", href: "/day-excursions/kiambethu-tea-farm" }] },
];

const excursionImages: Record<string, ImageName> = {
  "nairobi-national-park": "giraffes",
  "elephant-orphanage-giraffe-centre": "elephants",
  "nairobi-city-tour": "city",
  "kiambethu-tea-farm": "teafarm",
  "gatura-purple-tea-farm": "teapickers",
  "browns-food": "farm",
};
/** "PRICE FROM – USD 260" -> "From USD 260"; "PRICE VIA A NOAH VAN – USD 150" -> "USD 150 via a Noah van". */
const price = (label: string) => {
  const amount = label.match(/USD [\d,]+/)![0];
  return label.includes("NOAH") ? `${amount} via a Noah van` : `From ${amount}`;
};
export const excursions = pdf.excursions.map(item => ({ ...item, price: price(item.priceLabel), image: excursionImages[item.slug] }));

export const safaris = [
  { slug: "maasai-mara-kichwa-tembo", title: "Maasai Mara: Kichwa Tembo", price: "From USD 5,230 per person sharing", duration: "3 Nights & 4 Days", validity: "October – November", stay: "AndBeyond Kichwa Tembo", image: "lion" as ImageName, description: pdf.mara.description, includes: pdf.mara.includes, excludes: [] as string[] },
  { slug: "magical-kenya-13-days", title: "Magical Kenya: 13-Day Kenya Safari", price: "From USD 4,999 per person", duration: "12 Nights & 13 Days", validity: "October – November", stay: "Nairobi, Mount Kenya, Nakuru, Mara, Watamu", image: "rhinos" as ImageName, description: "", includes: pdf.magical.includes, excludes: pdf.magical.excludes },
];
const dayImages: ImageName[] = ["terminal", "skyline", "elephants", "rhino", "pejeta", "buffalo", "rift", "village", "coast", "beach", "watamu", "palms", "city"];
export const itinerary = pdf.magical.days.map((day, index) => ({ ...day, image: dayImages[index] }));

export const fleet = [
  { name: "Safari Land Cruiser", image: "cruiser" as ImageName, use: "Named in the outline for park excursions and safaris.", gallery: ["gamedrive", "track"] as ImageName[] },
  { name: "Noah Van", image: "van" as ImageName, use: "Named in the outline for the city tour and farm visits.", gallery: [] as ImageName[] },
];

// Layout samples only. Real articles are written by the client and published through the CMS.
export const posts = [
  { slug: "sample-story-one", title: "Article headline goes here", category: "Safaris", image: "sky" as ImageName },
  { slug: "sample-story-two", title: "A second headline for the journal", category: "Day trips", image: "tealand" as ImageName },
  { slug: "sample-story-three", title: "A third headline, a little longer than the others", category: "Coast", image: "palms" as ImageName },
];

export const faqs = [
  ["How do I ask for a quote?", "Use Plan My Journey: choose transport, a tour or both, then share your destination, dates, travellers and contact details."],
  ["Are the listed prices final?", "They are the starting or sample prices from the current outline. Your quote confirms the price."],
  ["Is sending the form a booking?", "No. It is an enquiry."],
];

export const nav = [
  { label: "Home", href: "/" },
  { label: "Transport", href: "/transport", children: services.map(s => ({ label: s.title, href: `/transport/${s.slug}` })) },
  { label: "Tours", href: "/tours", children: [{ label: "Safaris", href: "/safaris" }, { label: "Day Excursions", href: "/day-excursions" }, { label: "Destinations", href: "/destinations" }, { label: "Custom Journeys", href: "/custom-journeys" }] },
  { label: "Fleet", href: "/fleet" },
  { label: "About", href: "/about" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];
