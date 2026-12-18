import { ArrowDownRight, ArrowRight, ChevronDown, MapPin, Menu, Play, X } from "lucide-react";
import { useEffect, useState } from "react";

const images = {
  hero: "/images/safari-sunset.jpg",
  safari: "/images/safari-vehicle.jpg",
  nairobi: "/images/nairobi.jpg",
  coast: "/images/coast.jpg",
  coastPalms: "/images/coast-palms.jpg",
  night: "/images/nairobi-night.jpg",
};

const services = [
  { number: "01", title: "Airport transfers", body: "A calm, punctual welcome from JKIA to wherever your Kenya begins.", image: images.nairobi },
  { number: "02", title: "Private drivers", body: "A trusted local driver, on call for the road, the detour, and the moment in between.", image: images.safari },
  { number: "03", title: "Safari logistics", body: "Seamless movement between city, camp, conservancy, and coast.", image: images.coast },
  { number: "04", title: "Groups & corporate", body: "Thoughtful fleet coordination for teams, families, and full itineraries.", image: images.night },
];

const destinations = [
  { name: "Nairobi", tag: "City energy", image: images.nairobi },
  { name: "Maasai Mara", tag: "Wild at scale", image: images.safari },
  { name: "Diani Coast", tag: "Indian Ocean ease", image: images.coastPalms },
];

const proof = [
  ["01", "One point of contact", "From first pickup to final drop-off, your movement stays clear."],
  ["02", "Local intelligence", "Routes, timing, and small details shaped by people who know Kenya."],
  ["03", "Room to breathe", "Comfort-first vehicles and a pace that leaves space for the experience."],
];

function Reveal({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`reveal ${className}`}>{children}</div>;
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openService, setOpenService] = useState(0);

  useEffect(() => {
    const items = document.querySelectorAll<HTMLElement>(".reveal");
    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("is-visible");
        });
      }, { threshold: 0.12 });
      items.forEach((item) => observer.observe(item));
      return () => observer.disconnect();
    }
    items.forEach((item) => item.classList.add("is-visible"));
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <main className="site-shell">
      <header className={`site-header ${menuOpen ? "header-open" : ""}`}>
        <button className="wordmark" aria-label="Transport and Tours Kenya home" onClick={() => scrollTo("top")}>
          <span className="wordmark-mark">TTK<span /></span>
          <span className="wordmark-copy">Transport<br />& tours kenya</span>
        </button>
        <nav className="desktop-nav" aria-label="Main navigation">
          <button onClick={() => scrollTo("services")}>Services</button>
          <button onClick={() => scrollTo("destinations")}>Destinations</button>
          <button onClick={() => scrollTo("approach")}>Our approach</button>
        </nav>
        <button className="header-cta" onClick={() => scrollTo("enquire")}>Plan your journey <ArrowUpRight /></button>
        <button className="menu-button" aria-label={menuOpen ? "Close menu" : "Open menu"} onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X /> : <Menu />}
        </button>
        {menuOpen && <nav className="mobile-nav"><button onClick={() => scrollTo("services")}>Services</button><button onClick={() => scrollTo("destinations")}>Destinations</button><button onClick={() => scrollTo("approach")}>Our approach</button><button onClick={() => scrollTo("enquire")}>Plan your journey</button></nav>}
      </header>

      <section id="top" className="hero" aria-labelledby="hero-title">
        <img className="hero-image" src={images.hero} alt="Safari vehicles crossing the Kenyan savannah at sunset" fetchPriority="high" />
        <div className="hero-overlay" />
        <div className="hero-content">
          <p className="eyebrow light"><span className="eyebrow-dot" /> Kenya / movement, considered</p>
          <h1 id="hero-title">Go further.<br /><em>We’ll handle the road.</em></h1>
          <div className="hero-bottom">
            <p>Private transport and quietly exceptional tours, designed around the way you want to see Kenya.</p>
            <button className="round-arrow" onClick={() => scrollTo("intro")} aria-label="Explore the site"><ArrowDownRight /></button>
          </div>
        </div>
        <div className="hero-index"><span>01</span><span className="index-line" /><span>05</span></div>
      </section>

      <section id="intro" className="intro section-pad">
        <div className="section-kicker"><span>01</span><span className="kicker-line" /><span>Built for the journey</span></div>
        <div className="intro-grid">
          <Reveal><h2>Kenya is<br /><em>better in motion.</em></h2></Reveal>
          <Reveal className="intro-copy"><p>There is a version of travel that feels like logistics. And there is the version where every transfer becomes part of the story.</p><p>We make the space between places feel effortless, with dependable people, considered vehicles, and a route that leaves room for the unexpected.</p><button className="text-link" onClick={() => scrollTo("approach")}>Why we move differently <ArrowRight /></button></Reveal>
        </div>
      </section>

      <section id="services" className="services-section dark-section section-pad">
        <div className="section-kicker light"><span>02</span><span className="kicker-line" /><span>Move well</span></div>
        <div className="services-intro"><Reveal><h2>One road.<br /><em>Many ways to arrive.</em></h2></Reveal><Reveal><p className="light-muted">From the first airport welcome to the final ocean horizon, we coordinate the details that make Kenya feel easy.</p></Reveal></div>
        <div className="service-layout">
          <div className="service-list">
            {services.map((service, index) => <button key={service.number} className={`service-row ${openService === index ? "active" : ""}`} onClick={() => setOpenService(index)}><span className="service-number">{service.number}</span><span className="service-title">{service.title}</span><ChevronDown className="service-chevron" /><span className="service-body">{service.body}</span></button>)}
          </div>
          <div className="service-image-wrap"><img src={services[openService].image} alt={services[openService].title} /><div className="image-caption"><span>Current route</span><strong>{services[openService].title}</strong></div></div>
        </div>
      </section>

      <section id="approach" className="approach-section section-pad">
        <div className="section-kicker"><span>03</span><span className="kicker-line" /><span>Our standard</span></div>
        <div className="approach-grid"><Reveal><h2>Small details.<br /><em>Big difference.</em></h2></Reveal><Reveal className="approach-copy"><p className="large-copy">We believe the best journeys feel natural because someone thought through everything before you arrived.</p><div className="proof-list">{proof.map(([num, title, body]) => <div className="proof-item" key={num}><span>{num}</span><div><h3>{title}</h3><p>{body}</p></div></div>)}</div></Reveal></div>
      </section>

      <section id="destinations" className="destinations-section">
        <div className="destination-head section-pad"><div className="section-kicker light"><span>04</span><span className="kicker-line" /><span>Find your way</span></div><Reveal><h2>See Kenya<br /><em>in full colour.</em></h2></Reveal><p className="light-muted">Three starting points. A hundred ways to make the day yours.</p></div>
        <div className="destination-rail">{destinations.map((destination, index) => <article className="destination-card" key={destination.name}><img src={destination.image} loading="lazy" alt={`${destination.name} travel experience`} /><div className="destination-shade" /><div className="destination-meta"><span>0{index + 1} / 03</span><span><MapPin /> {destination.tag}</span></div><h3>{destination.name}</h3><button aria-label={`Explore ${destination.name}`}><ArrowUpRight /></button></article>)}</div>
      </section>

      <section className="quote-section section-pad"><Reveal><p className="quote-mark">“</p><blockquote>The road is not just how you get there. It is the first part of the story.</blockquote><div className="quote-rule" /><p className="quote-note">A better way to move through Kenya / Transport & Tours Kenya</p></Reveal></section>

      <section id="enquire" className="enquire-section"><div className="enquire-inner section-pad"><p className="eyebrow"><span className="eyebrow-dot" /> Start with a conversation</p><Reveal><h2>Where does<br /><em>Kenya start for you?</em></h2></Reveal><div className="enquire-bottom"><p>Share a few details and we’ll shape the right way to move, stay, and see more.</p><button className="big-link" onClick={() => window.location.href = "mailto:hello@transporttourskenya.com?subject=Plan my Kenya journey"}>Plan my journey <ArrowUpRight /></button></div></div></section>

      <footer className="site-footer section-pad"><div className="footer-top"><div className="footer-brand"><span className="wordmark-mark">TTK<span /></span><p>Private transport<br />and tours in Kenya.</p></div><div className="footer-links"><div><span className="footer-label">Explore</span><button onClick={() => scrollTo("services")}>Services</button><button onClick={() => scrollTo("destinations")}>Destinations</button><button onClick={() => scrollTo("approach")}>Our approach</button></div><div><span className="footer-label">Contact</span><a href="mailto:hello@transporttourskenya.com">hello@transporttourskenya.com</a><a href="tel:+254700000000">+254 700 000 000</a><span>Nairobi, Kenya</span></div></div></div><div className="footer-bottom"><span>© 2026 Transport & Tours Kenya</span><span>Built for the long way round.</span><span>Privacy / Terms</span></div></footer>
    </main>
  );
}

function ArrowUpRight() { return <ArrowRight className="arrow-up-right" />; }
