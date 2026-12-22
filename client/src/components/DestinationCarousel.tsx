import { ArrowLeft, ArrowRight, MapPin } from "lucide-react";
import { useEffect, useState } from "react";

const slides = [
  {
    name: "Nairobi",
    label: "City to savannah",
    image: "/images/nairobi.jpg",
    alt: "Nairobi skyline in daylight",
    description: "A city base for museum visits, local landmarks and wildlife close to the capital.",
    facts: [["Day excursions", "6 listed"], ["Sample prices", "USD 150–260"]],
    href: "/day-excursions",
    action: "Explore day excursions",
  },
  {
    name: "Maasai Mara",
    label: "Kichwa Tembo · signature safari",
    image: "/images/safari-drive-poster.webp",
    alt: "Safari vehicle on a dusty track; generic safari imagery used for context",
    description: "A sample stay at andBeyond Kichwa Tembo, with flights, transfers and safari activities included as listed in the package brief.",
    facts: [["Duration", "3 nights · 4 days"], ["From", "USD 5,230 per person sharing"]],
    href: "/signature-safaris",
    action: "View the safari details",
  },
  {
    name: "Diani Coast",
    label: "Indian Ocean · coastal Kenya",
    image: "/images/coast.jpg",
    alt: "Palm-fringed sandy coast on the Kenyan coast",
    description: "Add the coast to a wider Kenya itinerary and shape the route around your dates.",
    facts: [["Journey style", "Custom"], ["Next step", "Share your dates"]],
    href: "/?journey=Diani%20Coast#enquire",
    action: "Plan a coastal journey",
  },
] as const;

export default function DestinationCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [motionAllowed, setMotionAllowed] = useState(false);
  const [paused, setPaused] = useState(false);
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const active = slides[activeIndex];

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setMotionAllowed(!preference.matches);
    update();
    preference.addEventListener("change", update);
    return () => preference.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!motionAllowed || paused) return;
    const timer = window.setInterval(() => setActiveIndex(index => (index + 1) % slides.length), 8000);
    return () => window.clearInterval(timer);
  }, [motionAllowed, paused]);

  const move = (step: number) => setActiveIndex(index => (index + step + slides.length) % slides.length);

  return (
    <section id="destinations" className="destinations-section" aria-labelledby="destination-title">
      <div className="destination-head section-pad">
        <div className="section-kicker light"><span>04</span><span className="kicker-line" /><span>Find your way</span></div>
        <h2 id="destination-title">See Kenya<br /><em>in full colour.</em></h2>
        <p className="light-muted">A few places to begin. Let the route take shape around you.</p>
      </div>
      <div className="destination-feature section-pad">
        <div
          className="destination-stage"
          role="region"
          aria-roledescription="carousel"
          aria-label="Kenya destinations"
          tabIndex={0}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocusCapture={() => setPaused(true)}
          onBlurCapture={event => {
            const next = event.relatedTarget;
            if (!(next instanceof Node) || !event.currentTarget.contains(next)) setPaused(false);
          }}
          onKeyDown={event => {
            if (event.key === "ArrowRight") { event.preventDefault(); move(1); }
            if (event.key === "ArrowLeft") { event.preventDefault(); move(-1); }
          }}
          onTouchStart={event => setTouchStart(event.touches[0]?.clientX ?? null)}
          onTouchEnd={event => {
            if (touchStart === null) return;
            const end = event.changedTouches[0]?.clientX;
            if (end === undefined) return;
            const distance = end - touchStart;
            if (distance < -44) move(1);
            if (distance > 44) move(-1);
            setTouchStart(null);
          }}
        >
          <img key={active.image} className="destination-stage-image" src={active.image} alt={active.alt} loading="eager" />
          <div className="destination-stage-copy" aria-live="polite" aria-atomic="true">
            <p className="destination-eyebrow"><MapPin aria-hidden="true" /> {active.label}</p>
            <h3>{active.name}</h3>
            <p className="destination-description">{active.description}</p>
            <a className="destination-action" href={active.href}>{active.action} <ArrowRight aria-hidden="true" /></a>
            <div className="destination-thumbnails" aria-label="Choose a destination">
              {slides.map((slide, index) => (
                <button key={slide.name} type="button" className={index === activeIndex ? "is-active" : ""} aria-label={`Show ${slide.name}`} aria-pressed={index === activeIndex} onClick={() => setActiveIndex(index)}>
                  <img src={slide.image} alt="" loading="lazy" />
                  <span>{slide.name}</span>
                </button>
              ))}
            </div>
          </div>
          <aside className="destination-dashboard" aria-label={`${active.name} trip notes`}>
            <span className="destination-dashboard-label">Trip notes <b>0{activeIndex + 1} / 0{slides.length}</b></span>
            {active.facts.map(([label, value]) => <div className="destination-fact" key={label}><span>{label}</span><strong>{value}</strong></div>)}
            <div className="destination-dashboard-rule" />
            <span className="destination-dashboard-foot">Transport &amp; tours · Kenya</span>
          </aside>
          <div className="destination-arrows">
            <button type="button" onClick={() => move(-1)} aria-label="Previous destination"><ArrowLeft aria-hidden="true" /></button>
            <button type="button" onClick={() => move(1)} aria-label="Next destination"><ArrowRight aria-hidden="true" /></button>
          </div>
          <span className="destination-slide-count" aria-hidden="true">0{activeIndex + 1} <i /> 0{slides.length}</span>
        </div>
      </div>
    </section>
  );
}
