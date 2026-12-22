import { ArrowDown, ArrowRight, Check, MapPin } from "lucide-react";
import { useEffect, useRef, useState } from "react";

type Props = { motionAllowed: boolean };

const scenes = [
  {
    id: "day-excursions",
    label: "Day excursions",
    eyebrow: "01 · Day excursions",
    title: "Days worth<br /><em>remembering.</em>",
    description: "From Nairobi's wild edge to tea farms, gardens and food experiences, choose a day out that fits your Kenya journey.",
    linkText: "Explore all six excursions",
    linkHref: "/day-excursions",
    ticketHead: "Six excursions listed",
    ticketPrice: "USD 150–260",
    ticketLabel: "Sample prices",
    trips: [
      ["Nairobi National Park", "USD 260"],
      ["Elephant Orphanage & Giraffe Centre", "USD 200"],
      ["Nairobi City Tour · half day via Noah van", "USD 150"],
    ],
    moreTrips: "Also listed: Kiambethu Tea Farm · USD 180 · Gatura Gardens Purple Tea Farm · USD 190 · Browns Food · USD 160 — all via Noah van.",
    image: "/images/nairobi.jpg",
    imageAlt: "Nairobi city view",
    credit: "Image: Nairobi city view",
  },
  {
    id: "maasai-mara",
    label: "Maasai Mara · Kichwa Tembo",
    eyebrow: "02 · Signature safari",
    title: "Wild at<br /><em>your pace.</em>",
    description: "A sample Maasai Mara stay at andBeyond Kichwa Tembo, with the flights, transfers and safari activities listed in the client brief.",
    linkText: "Explore the safari package",
    linkHref: "/signature-safaris",
    ticketHead: "Maasai Mara · Kichwa Tembo",
    ticketPrice: "Sample package",
    ticketLabel: "Package includes",
    price: { amount: "USD 5,230", unit: "per person sharing" },
    facts: [
      ["Duration", "3 nights · 4 days"],
      ["Validity", "October–November"],
    ],
    inclusions: [
      "andBeyond Kichwa Tembo, meals and drinks",
      "Park entry, game-drive refreshments and two safari activities per day",
      "Return flights to Mara Kichwa Tembo",
      "Transfers to and from Wilson Airport and the lodge airstrip",
      "Emergency evacuation insurance from Kichwa Tembo and laundry",
    ],
    video: "/video/safari-drive.mp4",
    videoPoster: "/images/safari-drive-poster.webp",
    credit: "Illustrative Pexels safari footage · not destination-specific",
  },
];

export default function ExperienceScrollSequence({ motionAllowed }: Props) {
  const [activeIndex, setActiveIndex] = useState(0);
  const sequenceRef = useRef<HTMLElement>(null);
  const secondMarkerRef = useRef<HTMLDivElement>(null);
  const safariVideoRef = useRef<HTMLVideoElement>(null);

  const scene = scenes[activeIndex];

  useEffect(() => {
    const sequence = sequenceRef.current;
    if (!sequence) return;
    const snapObserver = new IntersectionObserver(([entry]) => {
      document.documentElement.toggleAttribute("data-story-snap", entry.isIntersecting);
    }, { threshold: 0 });
    snapObserver.observe(sequence);
    return () => {
      snapObserver.disconnect();
      document.documentElement.removeAttribute("data-story-snap");
    };
  }, []);

  useEffect(() => {
    const marker = secondMarkerRef.current;
    if (!marker) return;
    let frame = 0;
    const update = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        const rect = marker.getBoundingClientRect();
        setActiveIndex(rect.top + rect.height / 2 <= window.innerHeight / 2 ? 1 : 0);
      });
    };
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    update();
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    const video = safariVideoRef.current;
    if (!video) return;
    if (activeIndex === 1 && motionAllowed) void video.play().catch(() => undefined);
    else video.pause();
  }, [activeIndex, motionAllowed]);

  return (
    <section ref={sequenceRef} className="experience-scroll" aria-label="Explore Kenya experiences">
      <div className="experience-sticky-stage" role="group" aria-roledescription="scrolling story" aria-label={`${scene.label}, scene ${activeIndex + 1} of ${scenes.length}`}>
        <div className="experience-media-stack" aria-hidden="true">
          {scene.image ? (
            <img className={`experience-media-layer ${activeIndex === 0 ? "is-active" : ""}`} src={scene.image} alt={scene.imageAlt} />
          ) : (
            <video
              ref={safariVideoRef}
              className={`experience-media-layer experience-video-layer ${activeIndex === 1 ? "is-active" : ""}`}
              muted
              loop
              playsInline
              preload="metadata"
              poster={scene.videoPoster}
            >
              <source src={scene.video} type="video/mp4" />
            </video>
          )}
          <div className="experience-image-wash" />
        </div>

        <div className="experience-topline section-pad">
          <div className="section-kicker light"><span>05</span><span className="kicker-line" /><span>Go a little further</span></div>
          <div className="experience-progress" aria-hidden="true">
            <span>0{activeIndex + 1}</span><i><b style={{ transform: `scaleX(${activeIndex === 0 ? 0.5 : 1})` }} /></i><span>0{scenes.length}</span>
          </div>
        </div>

        <div className="experience-layout section-pad">
          <div key={activeIndex} className="experience-story-copy" aria-live="polite" aria-atomic="true">
            <p className="experience-eyebrow"><MapPin aria-hidden="true" /> {scene.eyebrow}</p>
            <h2 id="experience-title" dangerouslySetInnerHTML={{ __html: scene.title }} />
            <p className="experience-description">{scene.description}</p>
            <a className="experience-link" href={scene.linkHref}>{scene.linkText} <ArrowRight aria-hidden="true" /></a>
          </div>

          <aside key={`facts-${activeIndex}`} className="experience-ticket" aria-label={`${scene.label} package facts`}>
            <div className="experience-ticket-head"><span>{scene.ticketHead}</span><strong>{scene.ticketPrice}</strong></div>
            {scene.price ? (
              <div className="experience-safari-price"><b>{scene.price.amount}</b><span>{scene.price.unit}</span></div>
            ) : (
              <div className="experience-ticket-label">{scene.ticketLabel}</div>
            )}
            {scene.trips ? (
              <>
                <div className="experience-trip-list">
                  {scene.trips.map(([name, price]) => (
                    <div key={name}><span>{name}</span><b>{price}</b></div>
                  ))}
                </div>
                <p className="experience-more-trips"><b>Also listed</b> {scene.moreTrips}.</p>
              </>
            ) : (
              <>
                <div className="experience-safari-facts">
                  {scene.facts.map(([label, value]) => (
                    <div key={label}><span>{label}</span><b>{value}</b></div>
                  ))}
                </div>
                <p className="experience-ticket-label">{scene.ticketLabel}</p>
                <ul className="experience-inclusions">
                  {scene.inclusions.map((item, i) => (
                    <li key={i}><Check aria-hidden="true" /> {item}</li>
                  ))}
                </ul>
                <p className="experience-validity-note">Validity year was not specified in the supplied brief.</p>
              </>
            )}
          </aside>
        </div>

        <div className="experience-bottomline">
          <span>{scene.credit}</span>
          <span className="experience-scroll-cue">Scroll to move through the story <ArrowDown aria-hidden="true" /></span>
        </div>
      </div>

      <div ref={secondMarkerRef} className="experience-scroll-marker" aria-hidden="true" />
      {Array.from({ length: 14 }, (_, index) => (index + 1) * 0.25).map(position => (
        <span key={position} className="experience-story-snap-point" style={{ top: `${position * 100}svh` }} aria-hidden="true" />
      ))}
    </section>
  );
}
