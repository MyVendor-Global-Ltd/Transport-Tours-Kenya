import { ArrowDownRight, ArrowRight, ChevronDown, MapPin, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import DestinationCarousel from "../components/DestinationCarousel";
import SiteFooter from "../components/SiteFooter";

const images = { hero: "/images/safari-drive-poster.webp", safari: "/images/safari-vehicle.jpg", nairobi: "/images/jkia-arrival.webp", coast: "/images/safari-drive-poster.webp", coastPalms: "/images/coast-palms.jpg", night: "/images/nairobi-night.jpg" };
const services = [
  { number: "01", title: "Airport transfers", body: "A calm, punctual welcome from JKIA to wherever your Kenya begins.", image: images.nairobi },
  { number: "02", title: "Private drivers", body: "A trusted local driver, on call for the road, the detour, and the moment in between.", image: images.safari },
  { number: "03", title: "Safari logistics", body: "Seamless movement between city, camp, conservancy, and coast.", image: images.coast },
  { number: "04", title: "Groups & corporate", body: "Thoughtful fleet coordination for teams, families, and full itineraries.", image: images.night },
];
const proof = [["01", "One point of contact", "From first pickup to final drop-off, your movement stays clear."], ["02", "Local intelligence", "Routes, timing, and small details shaped by people who know Kenya."], ["03", "Room to breathe", "Comfort-first vehicles and a pace that leaves space for the experience."]];
const excursions = [
  ["Nairobi National Park", "From USD 260", "Spot lions, giraffes, rhinos, zebras and more on a savannah just beyond the city. Includes park and vehicle entry, guide and safari Landcruiser; lunch excluded."],
  ["Elephant Orphanage & Giraffe Centre", "From USD 200", "Meet rescued elephant calves at the David Sheldrick Wildlife Trust, then get close to Rothschild’s giraffes. Includes entry fees, guide and Landcruiser; lunch excluded."],
  ["Nairobi City Tour · Half Day", "USD 150 via Noah van", "Explore Nairobi’s National Museum, Snake Park, Railway Museum and historic landmarks. Includes attraction and guide fees; dinner excluded."],
  ["Kiambethu Tea Farm", "USD 180 via Noah van", "Discover the heritage of one of Kenya’s oldest tea estates, established in 1910. Includes tea, coffee, lunch, entry and transport; personal expenses excluded."],
  ["Gatura Gardens Purple Tea Farm", "USD 190 via Noah van", "Pick and make purple tea by hand, walk a bamboo forest trail and finish at a waterfall. Includes tea, nature trail, buffet meal, entry and transport; personal expenses excluded."],
  ["Brown’s Food & Cheese Farm", "USD 160 via Noah van", "Tour an organic farm, see artisan cheese-making and enjoy a tasting and three-course meal. Includes entry, lunch and transport; personal expenses excluded."],
];
function Reveal({ children, className = "" }: { children: React.ReactNode; className?: string }) { return <div className={`reveal ${className}`}>{children}</div>; }

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openService, setOpenService] = useState(0);
  const [journeyOpen, setJourneyOpen] = useState(false);
  const [sending, setSending] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formError, setFormError] = useState("");
  const [motionAllowed, setMotionAllowed] = useState(true);
  useEffect(() => {
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotion = () => setMotionAllowed(!motionPreference.matches);
    updateMotion();
    motionPreference.addEventListener("change", updateMotion);
    if (new URLSearchParams(window.location.search).get("journey")) setJourneyOpen(true);
    const items = document.querySelectorAll<HTMLElement>(".reveal");
    if (!("IntersectionObserver" in window)) { items.forEach(item => item.classList.add("is-visible")); return; }
    const observer = new IntersectionObserver(entries => entries.forEach(entry => entry.target.classList.toggle("is-visible", entry.isIntersecting)), { threshold: 0.12 });
    items.forEach(item => observer.observe(item));
    return () => { observer.disconnect(); motionPreference.removeEventListener("change", updateMotion); };
  }, []);
  useEffect(() => { if (!journeyOpen) return; const esc = (event: KeyboardEvent) => { if (event.key === "Escape") setJourneyOpen(false); }; window.addEventListener("keydown", esc); return () => window.removeEventListener("keydown", esc); }, [journeyOpen]);
  const scrollTo = (id: string) => { document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }); setMenuOpen(false); };
  const submitJourney = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault(); setSending(true); setFormError("");
    const data = Object.fromEntries(new FormData(event.currentTarget).entries());
    try { const response = await fetch("/api/plan-journey", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) }); const result = await response.json(); if (!response.ok) throw new Error(result.error || "Could not send your enquiry. Please try again."); setSubmitted(true); }
    catch (error) { setFormError(error instanceof Error ? error.message : "Could not send your enquiry. Please try again."); }
    finally { setSending(false); }
  };
  const openJourney = () => { setSubmitted(false); setFormError(""); setJourneyOpen(true); };
  return <main className="site-shell">
    <header className={`site-header ${menuOpen ? "header-open" : ""}`}>
      <button className="wordmark" aria-label="Transport and Tours Kenya home" onClick={() => scrollTo("top")}><span className="wordmark-mark">TTK<span /></span><span className="wordmark-copy">Transport<br />& tours kenya</span></button>
      <nav className="desktop-nav" aria-label="Main navigation">
        <div className="nav-dropdown"><button aria-haspopup="true">Transport <ChevronDown /></button><div className="dropdown-panel"><button onClick={() => scrollTo("services")}>Airport transfers</button><button onClick={() => scrollTo("services")}>Corporate travel</button><button onClick={() => scrollTo("services")}>Weddings & events</button><button onClick={() => scrollTo("services")}>Long-distance & intercity</button><button onClick={() => scrollTo("services")}>Vehicle hire</button></div></div>
        <div className="nav-dropdown"><button aria-haspopup="true">Tours <ChevronDown /></button><div className="dropdown-panel"><a href="/signature-safaris">Safaris</a><a href="/day-excursions">Day excursions</a><button onClick={() => scrollTo("destinations")}>Destinations</button><a href="/kenya-travel-guide">Kenya travel guide</a><button onClick={openJourney}>Custom journeys</button></div></div>
        <button onClick={() => scrollTo("services")}>Fleet</button><button onClick={() => scrollTo("approach")}>About</button><button onClick={() => scrollTo("enquire")}>Contact</button>
      </nav>
      <button className="header-cta" onClick={openJourney}>Plan your journey <ArrowRight className="arrow-up-right" /></button>
      <button className="menu-button" aria-label={menuOpen ? "Close menu" : "Open menu"} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
      {menuOpen && <nav className="mobile-nav"><button onClick={() => scrollTo("services")}>Transport services</button><a href="/day-excursions">Day excursions</a><a href="/signature-safaris">Signature safaris</a><a href="/kenya-travel-guide">Kenya travel guide</a><button onClick={() => scrollTo("destinations")}>Destinations</button><button onClick={() => scrollTo("approach")}>About</button><button onClick={openJourney}>Plan your journey</button></nav>}
    </header>
    <section id="top" className="hero" aria-labelledby="hero-title"><video className="hero-image hero-video" aria-hidden="true" autoPlay={motionAllowed} muted loop playsInline preload="metadata" poster={images.hero}><source src="/video/safari-drive.mp4" type="video/mp4" /></video><div className="hero-overlay" /><div className="hero-content"><p className="eyebrow light"><span className="eyebrow-dot" /> Kenya / movement, considered</p><h1 id="hero-title">Go further.<br /><em>We’ll handle the road.</em></h1><div className="hero-bottom"><p>Private transport and quietly exceptional tours, designed around the way you want to see Kenya.</p><button className="round-arrow" onClick={() => scrollTo("intro")} aria-label="Explore the site"><ArrowDownRight /></button></div></div><div className="hero-index"><span>01</span><span className="index-line" /><span>05</span></div></section>
    <section id="intro" className="intro section-pad"><div className="section-kicker"><span>01</span><span className="kicker-line" /><span>Built for the journey</span></div><div className="intro-grid"><Reveal><h2>Kenya is<br /><em>better in motion.</em></h2></Reveal><Reveal className="intro-copy"><p>There is a version of travel that feels like logistics. And there is the version where every transfer becomes part of the story.</p><p>We make the space between places feel effortless, with dependable people, considered vehicles, and a route that leaves room for the unexpected.</p><button className="text-link" onClick={() => scrollTo("approach")}>Why we move differently <ArrowRight /></button></Reveal></div></section>
    <section id="services" className="services-section dark-section section-pad"><div className="section-kicker light"><span>02</span><span className="kicker-line" /><span>Move well</span></div><div className="services-intro"><Reveal><h2>One road.<br /><em>Many ways to arrive.</em></h2></Reveal><Reveal><p className="light-muted">From the first airport welcome to the final ocean horizon, we coordinate the details that make Kenya feel easy.</p></Reveal></div><div className="service-layout"><div className="service-list">{services.map((service, index) => <button key={service.number} className={`service-row ${openService === index ? "active" : ""}`} onClick={() => setOpenService(index)}><span className="service-number">{service.number}</span><span className="service-title">{service.title}</span><ChevronDown className="service-chevron" /><span className="service-body">{service.body}</span></button>)}</div><div className="service-image-wrap"><img src={services[openService].image} alt={services[openService].title} /><div className="image-caption"><span>Current route</span><strong>{services[openService].title}</strong></div></div></div></section>
    <section id="approach" className="approach-section section-pad"><div className="section-kicker"><span>03</span><span className="kicker-line" /><span>Our standard</span></div><div className="approach-grid"><Reveal><h2>Small details.<br /><em>Big difference.</em></h2></Reveal><Reveal className="approach-copy"><p className="large-copy">We believe the best journeys feel natural because someone thought through everything before you arrived.</p><div className="proof-list">{proof.map(([num, title, body]) => <div className="proof-item" key={num}><span>{num}</span><div><h3>{title}</h3><p>{body}</p></div></div>)}</div></Reveal></div></section>
    <DestinationCarousel />
    <section className="package-preview section-pad">
      <div className="section-kicker"><span>05</span><span className="kicker-line" /><span>Go a little further</span></div>
      <div className="package-preview-grid">
        <Reveal><h2>Days worth<br /><em>remembering.</em></h2></Reveal>
        <Reveal className="package-preview-copy">
          <p>From Nairobi’s wild edge to the tea hills of Limuru, find an excursion that feels like your own.</p>
          <div className="package-facts" aria-label="Day excursion facts">
            <div><span>Day excursions</span><strong>6 listed</strong></div>
            <div><span>Sample prices</span><strong>USD 150–260</strong></div>
          </div>
          <a className="text-link" href="/day-excursions">Explore day excursions <ArrowRight /></a>
        </Reveal>
      </div>
      <div className="package-preview-grid safari-promo">
        <Reveal><h2>Wild at<br /><em>your pace.</em></h2></Reveal>
        <Reveal className="package-preview-copy">
          <p>A considered Maasai Mara escape, with every transfer, stay, and game drive thoughtfully connected.</p>
          <div className="package-facts package-facts-safari" aria-label="Maasai Mara Kichwa Tembo package facts">
            <div><span>Duration</span><strong>3 nights · 4 days</strong></div>
            <div><span>From</span><strong>USD 5,230 per person sharing</strong></div>
            <div><span>Validity</span><strong>October – November</strong></div>
          </div>
          <a className="text-link" href="/signature-safaris">Explore signature safaris <ArrowRight /></a>
        </Reveal>
      </div>
    </section>
    <section className="arrival-section section-pad"><div className="arrival-image"><img src="/images/jkia-arrival.webp" alt="Kenya Airways aircraft at Nairobi’s Jomo Kenyatta International Airport" loading="lazy" /><span>Arrival / Nairobi</span></div><div className="arrival-copy"><div className="section-kicker"><span>06</span><span className="kicker-line" /><span>From runway to road</span></div><Reveal><h2>Land well.<br /><em>Leave the logistics to us.</em></h2><p>At JKIA, the journey begins before the highway: a clear pickup, a little room after landing, then the road into Nairobi or onward across Kenya.</p><button className="text-link" onClick={openJourney}>Arrange an airport transfer <ArrowRight /></button><small>Aircraft shown for context; no airline affiliation implied. Photo: Zak H / Pexels.</small></Reveal></div></section>
    <section id="enquire" className="enquire-section"><div className="enquire-inner section-pad"><p className="eyebrow"><span className="eyebrow-dot" /> Start with a conversation</p><Reveal><h2>Where does<br /><em>Kenya start for you?</em></h2></Reveal><div className="enquire-bottom"><p>Share a few details and we’ll shape the right way to move, stay, and see more.</p><button className="big-link" onClick={openJourney}>Plan my journey <ArrowRight className="arrow-up-right" /></button></div></div></section>
    <SiteFooter />
    {journeyOpen && <div className="modal-backdrop" role="presentation" onMouseDown={event => { if (event.target === event.currentTarget) setJourneyOpen(false); }}><section className="journey-modal" role="dialog" aria-modal="true" aria-labelledby="journey-title"><button className="modal-close" onClick={() => setJourneyOpen(false)} aria-label="Close enquiry form"><X /></button>{submitted ? <div className="form-success"><p className="eyebrow"><span className="eyebrow-dot" /> Enquiry received</p><h2 id="journey-title">We’ll be<br /><em>in touch soon.</em></h2><p>Thank you for sharing your plans. Our team will follow up with you shortly.</p><button className="text-link" onClick={() => setJourneyOpen(false)}>Close <ArrowRight /></button></div> : <><p className="eyebrow"><span className="eyebrow-dot" /> Start with a conversation</p><h2 id="journey-title">Plan your<br /><em>journey.</em></h2><form onSubmit={submitJourney} className="journey-form"><label>What are you planning?<select name="journeyType" required defaultValue=""><option value="" disabled>Select one</option><option>Transport</option><option>Tour</option><option>Transport and tour</option></select></label><label>Destination<input name="destination" placeholder="Where would you like to go?" defaultValue={new URLSearchParams(window.location.search).get("journey") || ""} required /></label><div className="form-row"><label>Travel date<input name="startDate" type="date" required /></label><label>Return date<input name="endDate" type="date" /></label></div><div className="form-row"><label>Adults<input name="adults" type="number" min="1" max="50" defaultValue="1" required /></label><label>Children<input name="children" type="number" min="0" max="50" defaultValue="0" required /></label></div><div className="form-row"><label>Your name<input name="name" autoComplete="name" required /></label><label>Email<input name="email" type="email" autoComplete="email" required /></label></div><label>Phone / WhatsApp<input name="phone" type="tel" autoComplete="tel" required /></label><label className="honeypot" aria-hidden="true">Leave this blank<input name="website" tabIndex={-1} autoComplete="off" /></label>{formError && <p className="form-error" role="alert">{formError}</p>}<button className="form-submit" disabled={sending}>{sending ? "Sending…" : "Send journey enquiry"} <ArrowRight /></button><small>By submitting, you agree to be contacted about your enquiry.</small></form></>}</section></div>}
  </main>;
}
