import { Router, useLocation } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import Layout from "./components/Layout";
import { destinations, excursions, posts, safaris, services } from "./content/site";
import { About, Article, Blog, Cancellation, Contact, Faqs, Fleet, PhotoCredits, Privacy, Terms } from "./pages/Company";
import Home from "./pages/Home";
import NotFound from "./pages/NotFound";
import PlanJourney from "./pages/PlanJourney";
import { CustomJourneys, DayExcursions, DestinationDetail, Destinations, ExcursionDetail, SafariDetail, Safaris, ToursOverview } from "./pages/Tours";
import { TransportOverview, TransportService } from "./pages/Transport";

const fixed: Record<string, () => React.ReactNode> = {
  "/": Home, "/transport": TransportOverview, "/tours": ToursOverview, "/safaris": Safaris, "/day-excursions": DayExcursions,
  "/destinations": Destinations, "/custom-journeys": CustomJourneys, "/fleet": Fleet, "/about": About, "/blog": Blog,
  "/contact": Contact, "/plan-my-journey": PlanJourney, "/faqs": Faqs, "/cancellation-policy": Cancellation,
  "/terms": Terms, "/privacy": Privacy, "/photo-credits": PhotoCredits,
};

function page(path: string) {
  const Fixed = fixed[path];
  if (Fixed) return <Fixed />;
  const [, section, slug] = path.split("/");
  if (section === "transport") { const service = services.find(s => s.slug === slug); if (service) return <TransportService service={service} />; }
  if (section === "safaris" && safaris.some(s => s.slug === slug)) return <SafariDetail slug={slug} />;
  if (section === "day-excursions" && excursions.some(e => e.slug === slug)) return <ExcursionDetail slug={slug} />;
  if (section === "destinations") { const d = destinations.find(x => x.slug === slug); if (d) return <DestinationDetail destination={d} />; }
  if (section === "blog" && posts.some(p => p.slug === slug)) return <Article slug={slug} />;
  return <NotFound />;
}

function Screen() {
  const [location] = useLocation();
  const path = location.replace(/(.)\/$/, "$1");
  return <Layout path={path}>{page(path)}</Layout>;
}

export default function App({ initialPath }: { initialPath?: string } = {}) {
  // Prerendering passes the path explicitly: there is no browser location.
  return <ErrorBoundary><Router ssrPath={initialPath}><Screen /></Router></ErrorBoundary>;
}
