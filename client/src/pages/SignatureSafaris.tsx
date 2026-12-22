import { ArrowRight, Check, MapPin } from "lucide-react";
import { useEffect } from "react";
import SiteFooter from "../components/SiteFooter";

const days = [
  ["Nairobi", "Arrival in Nairobi", "Meet-and-assist at Jomo Kenyatta International Airport, private transfer to Trademark Hotel, and an easy first evening to settle in."],
  ["Nairobi", "Welcome, M-Pesa & dinner at Hero", "Welcome breakfast and introductions, help setting up M-Pesa, a business-opportunity meeting at Windsor Golf & Country Club, then dinner at Hero Restaurant."],
  ["Nairobi", "Wildlife, city stories & local tables", "Nairobi National Park, the David Sheldrick Wildlife Trust and Giraffe Centre, lunch at Talisman, a short city and National Museum visit, then dinner at Mawimbi Seafood & Cafe."],
  ["Laikipia", "Ol Pejeta & Mount Kenya", "Travel to Ol Pejeta Conservancy to learn about conservation of the northern white rhino. Lunch at Serena Sweetwaters, then continue to Fairmont Mount Kenya Safari Club."],
  ["Laikipia", "A slower day at Mount Kenya", "Enjoy a relaxed morning at Fairmont, visit Mount Kenya Wildlife Conservancy, then return to the hotel for lunch and an unhurried afternoon."],
  ["Lake Nakuru", "Into the Rift Valley", "Drive to Lake Nakuru, check in for lunch, take time to enjoy the lodge, then head out for an evening game drive among the park's wildlife and birdlife."],
  ["Maasai Mara", "The Mara at golden hour", "Continue to Sarova Mara Game Camp, arrive for lunch and a little time to settle in, then head out for an evening game drive across the savannah."],
  ["Maasai Mara", "Full day on safari", "Set out after breakfast for a full-day game drive with a picnic lunch. The day also includes a visit with a Maasai community to learn about local traditions and everyday life."],
  ["Watamu", "Bush to coast", "Drive back to Nairobi for the scheduled flight to Malindi. A private transfer meets you there for check-in at Medina Palms and a relaxed first coastal evening."],
  ["Watamu", "A day at your own pace", "Take the day to enjoy the beach, pool or resort at leisure. Lunch is at Medina Palms, with dinner planned at Papa Remo Beach Restaurant."],
  ["Watamu", "Sail the coastline by dhow", "Enjoy a half-day dhow experience along the Watamu coast. Keep the afternoon open, then watch the light change over dinner at Licht Haus."],
  ["Nairobi", "A coastal farewell, then back to Nairobi", "A leisurely morning and early lunch, then transfer to Malindi Airport with a brief town visit en route. Fly to Nairobi, check into Trademark Hotel and enjoy an evening visit to Troy's Place at Skynest Residences."],
  ["Departure", "One last taste of Kenya", "After breakfast and a 10 AM check-out, browse for souvenirs and share a farewell lunch at Cultiva Farm before your transfer to the airport."],
] as const;

const packageIncluded = [
  "Accommodation as listed: 4 nights Trademark Hotel; 2 nights Fairmont Mount Kenya Safari Club; 1 night Lake Naivasha Sopa Lodge; 2 nights Sarova Mara Game Camp; 3 nights Medina Palms Watamu",
  "Safari Land Cruiser transport for Nairobi National Park, Fairmont, Lake Nakuru and Maasai Mara",
  "One-way flight from the Maasai Mara to Nairobi, plus local flights listed in the itinerary",
  "Professional tour guide and game drives",
  "Listed entry fees: Nairobi National Park, David Sheldrick, Giraffe Centre, National Museum, Ol Pejeta, Lake Nakuru, Maasai Mara and Watamu Marine Park",
  "Dhow fees, itinerary transport including recommended restaurants, and return airport transfer between Nairobi accommodation and JKIA",
];

const maraIncluded = [
  "3 nights / 4 days at andBeyond Kichwa Tembo",
  "All meals, soft drinks, house wines, local spirits and beers",
  "Park fees and refreshments on game drives",
  "Two safari activities per day and laundry service",
  "Return flights to Mara Kichwa Tembo, Wilson Airport transfers and lodge-airstrip transfers",
  "Emergency medical evacuation insurance from Kichwa Tembo",
];

export default function SignatureSafaris() {
  useEffect(() => {
    const elements = document.querySelectorAll<HTMLElement>(".reveal");
    if (!("IntersectionObserver" in window)) { elements.forEach(element => element.classList.add("is-visible")); return; }
    const observer = new IntersectionObserver(entries => entries.forEach(entry => entry.target.classList.toggle("is-visible", entry.isIntersecting)), { threshold: .12 });
    elements.forEach(element => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  return <main className="detail-page safari-detail-page">
    <header className="detail-top"><a href="/" className="wordmark" aria-label="Transport and Tours Kenya home"><span className="wordmark-mark">TTK<span /></span><span className="wordmark-copy">Transport<br />&amp; tours kenya</span></a><a className="header-cta" href="/?journey=Magical%20Kenya%2013-day%20safari#enquire">Plan your journey <ArrowRight className="arrow-up-right" /></a></header>
    <section className="detail-hero safari-hero"><div><p className="eyebrow light"><span className="eyebrow-dot" /> Signature journey / Kenya coast to savannah</p><h1>Magical<br /><em>Kenya.</em></h1><p>Thirteen days from Nairobi's first welcome to the Indian Ocean and back: wildlife, highlands, culture and coast, brought together in one considered route.</p><a className="safari-hero-link" href="#magical-itinerary">Explore the itinerary <ArrowRight /></a></div><div className="safari-hero-index">01 <i /> 13 DAYS</div></section>

    <section className="safari-overview section-pad" id="magical-itinerary">
      <div className="section-kicker"><span>01</span><span className="kicker-line" /><span>Magical Kenya · October–November</span></div>
      <div className="safari-overview-grid"><div><p className="eyebrow"><MapPin aria-hidden="true" /><span>12 nights · 13 days</span></p><h2>A country in<br /><em>one remarkable journey.</em></h2><p className="large-copy">Begin in Nairobi, travel north to Ol Pejeta and Mount Kenya, follow the wildlife into the Mara, then trade the savannah for the Swahili coast.</p><p>The supplied sample package is priced from <strong>USD 4,999 per person</strong> and is marked valid October–November. Share your dates with the team to confirm availability and a current quote.</p><a className="big-link" href="/?journey=Magical%20Kenya%2013-day%20safari#enquire">Ask about this itinerary <ArrowRight className="arrow-up-right" /></a></div>
        <aside className="safari-route-card"><img src="/images/safari-sunset.jpg" alt="Evening light over the Kenyan savannah" /><div className="route-card-overlay"><span>Kenya, coast to country</span><strong>Nairobi <i /> Laikipia <i /> Nakuru <i /> Mara <i /> Watamu</strong></div></aside>
      </div>
      <div className="itinerary-heading"><div><p className="eyebrow"><span className="eyebrow-dot" /> Day by day</p><h3>Thirteen days,<br /><em>well connected.</em></h3></div><p>Open a day for the details. The route balances guided wildlife experiences with time to rest, explore and enjoy the coast.</p></div>
      <div className="itinerary-list">{days.map(([place, title, description], index) => <details className="itinerary-day" id={`day-${index + 1}`} key={title} open={index === 0}><summary><span className="itinerary-num">{String(index + 1).padStart(2, "0")}</span><span className="itinerary-place">{place}</span><span className="itinerary-title">{title}</span><span className="itinerary-plus" aria-hidden="true">+</span></summary><div className="itinerary-detail"><p>{description}</p>{index === 0 && <small>Accommodation: Trademark Hotel (as outlined in the package inclusions).</small>}</div></details>)}</div>
      <p className="itinerary-note"><strong>One detail to confirm:</strong> the day-by-day outline names Sarova Lion Hill Game Lodge for the Lake Nakuru night, while the inclusions list Lake Naivasha Sopa Lodge. We have kept both source references visible; please confirm the intended lodge when requesting a quote.</p>
    </section>

    <section className="safari-inclusions section-pad"><div className="safari-inclusions-head"><p className="eyebrow light"><span className="eyebrow-dot" /> What's included</p><h2>The details,<br /><em>thought through.</em></h2><p>The inclusions below are transcribed and lightly consolidated from the supplied itinerary outline. Restaurant meals are not included unless noted in the itinerary.</p></div><ul>{packageIncluded.map(item => <li key={item}><Check aria-hidden="true" />{item}</li>)}</ul><div className="exclusions-note"><span>Not included</span><p>Gratuities; lunches and dinners at recommended restaurants; personal purchases or optional extras; statutory increases beyond the operator's control.</p></div></section>

    <section className="mara-package section-pad" id="maasai-mara"><div className="section-kicker"><span>02</span><span className="kicker-line" /><span>Also in the collection · Maasai Mara</span></div><div className="mara-package-grid"><div><p className="eyebrow"><span className="eyebrow-dot" /> Kichwa Tembo · October–November</p><h2>Wild at<br /><em>your pace.</em></h2><p className="large-copy">A four-day Mara escape, based at andBeyond Kichwa Tembo, with flights, transfers, game drives and camp comforts connected in one stay.</p><div className="safari-facts"><div><span>From</span><strong>USD 5,230</strong><small>per person sharing</small></div><div><span>Duration</span><strong>3 nights</strong><small>4 days</small></div><div><span>Validity</span><strong>October –</strong><small>November</small></div></div><a className="big-link" href="/?journey=Maasai%20Mara%20Kichwa%20Tembo#enquire">Enquire about this safari <ArrowRight className="arrow-up-right" /></a></div><aside className="mara-inclusions"><p className="eyebrow light"><span className="eyebrow-dot" /> Included in the sample package</p><ul>{maraIncluded.map(item => <li key={item}><Check aria-hidden="true" />{item}</li>)}</ul></aside></div></section>

    <section className="detail-cta section-pad"><p className="eyebrow"><span className="eyebrow-dot" /> Your Kenya story</p><h2>Start with a route.<br /><em>Make it your own.</em></h2><a className="big-link" href="/?journey=Magical%20Kenya%2013-day%20safari#enquire">Plan your journey <ArrowRight className="arrow-up-right" /></a></section>
    <SiteFooter />
  </main>;
}
