// Every public route with its <title>. Meta descriptions are left empty on purpose:
// the client wants SEO copy written by hand. Fill `description` when it is approved.
import { destinations, excursions, posts, safaris, services } from "./site";

export type RouteMeta = { path: string; title: string; description: string };
const page = (path: string, title: string): RouteMeta => ({ path, title, description: "" });

export const routes: RouteMeta[] = [
  page("/", "Home"),
  page("/transport", "Transport"),
  ...services.map(s => page(`/transport/${s.slug}`, s.title)),
  page("/tours", "Tours"),
  page("/safaris", "Safaris"),
  ...safaris.map(s => page(`/safaris/${s.slug}`, s.title)),
  page("/day-excursions", "Day Excursions"),
  ...excursions.map(e => page(`/day-excursions/${e.slug}`, e.title)),
  page("/destinations", "Destinations"),
  ...destinations.map(d => page(`/destinations/${d.slug}`, d.name)),
  page("/custom-journeys", "Custom Journeys"),
  page("/fleet", "Fleet"),
  page("/about", "About"),
  page("/blog", "Blog"),
  ...posts.map(p => page(`/blog/${p.slug}`, "Journal article (sample)")),
  page("/contact", "Contact"),
  page("/plan-my-journey", "Plan My Journey"),
  page("/faqs", "FAQs"),
  page("/cancellation-policy", "Cancellation Policy"),
  page("/terms", "Terms"),
  page("/privacy", "Privacy Policy"),
  page("/photo-credits", "Photo Credits"),
];
export const fullTitle = (title: string) => (title === "Home" ? "Transport & Tours Kenya" : `${title} | Transport & Tours Kenya`);
