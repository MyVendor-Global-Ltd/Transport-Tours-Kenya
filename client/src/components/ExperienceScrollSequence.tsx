import { ArrowDown, ArrowRight, Check, MapPin } from "lucide-react";
import { useEffect, useRef, useState } from "react";

type Props = { motionAllowed: boolean };

export default function ExperienceScrollSequence({ motionAllowed }: Props) {
  const [activeIndex, setActiveIndex] = useState(0);
  const sequenceRef = useRef<HTMLElement>(null);
  const secondMarkerRef = useRef<HTMLDivElement>(null);
  const safariVideoRef = useRef<HTMLVideoElement>(null);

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

  const activeLabel = activeIndex === 0 ? "Day excursions" : "Maasai Mara · Kichwa Tembo";

  return (
    <section ref={sequenceRef} className="experience-scroll" aria-label="Explore Kenya experiences">
      <div className="experience-sticky-stage" role="group" aria-roledescription="scrolling story" aria-label={`${activeLabel}, scene ${activeIndex + 1} of 2`}>
        <div className="experience-media-stack" aria-hidden="true">
          <img className={`experience-media-layer ${activeIndex === 0 ? "is-active" : ""}`} src="/images/nairobi.jpg" alt="" />
          <video
            ref={safariVideoRef}
            className={`experience-media-layer experience-video-layer ${activeIndex === 1 ? "is-active" : ""}`}
            muted
            loop
            playsInline
            preload="metadata"
            poster="/images/safari-drive-poster.webp"
          >
            <source src="/video/safari-drive.mp4" type="video/mp4" />
          </video>
          <div className="experience-image-wash" />
        </div>

        <div className="experience-topline section-pad">
          <div className="section-kicker light"><span>05</span><span className="kicker-line" /><span>Go a little further</span></div>
          <div className="experience-progress" aria-hidden="true">
            <span>0{activeIndex + 1}</span><i><b style={{ transform: `scaleX(${activeIndex === 0 ? 0.5 : 1})` }} /></i><span>02</span>
          </div>
        </div>

        <div className="experience-layout section-pad">
          <div key={activeIndex} className="experience-story-copy" aria-live="polite" aria-atomic="true">
            <p className="experience-eyebrow"><MapPin aria-hidden="true" /> {activeIndex === 0 ? "01 · Day excursions" : "02 · Signature safari"}</p>
            {activeIndex === 0 ? (
              <>
                <h2 id="experience-title">Days worth<br /><em>remembering.</em></h2>
                <p className="experience-description">From Nairobi’s wild edge to tea farms, gardens and food experiences, choose a day out that fits your Kenya journey.</p>
                <a className="experience-link" href="/day-excursions">Explore all six excursions <ArrowRight aria-hidden="true" /></a>
              </>
            ) : (
              <>
                <h2 id="experience-title">Wild at<br /><em>your pace.</em></h2>
                <p className="experience-description">A sample Maasai Mara stay at andBeyond Kichwa Tembo, with the flights, transfers and safari activities listed in the client brief.</p>
                <a className="experience-link" href="/signature-safaris">Explore the safari package <ArrowRight aria-hidden="true" /></a>
              </>
            )}
          </div>

          <aside key={`facts-${activeIndex}`} className="experience-ticket" aria-label={activeIndex === 0 ? "Day excursion sample prices" : "Maasai Mara Kichwa Tembo package facts"}>
            {activeIndex === 0 ? (
              <>
                <div className="experience-ticket-head"><span>Six excursions listed</span><strong>USD 150–260</strong></div>
                <div className="experience-ticket-label">Sample prices</div>
                <div className="experience-trip-list">
                  <div><span>Nairobi National Park</span><b>USD 260</b></div>
                  <div><span>Elephant Orphanage &amp; Giraffe Centre</span><b>USD 200</b></div>
                  <div><span>Nairobi City Tour · half day via Noah van</span><b>USD 150</b></div>
                </div>
                <p className="experience-more-trips"><b>Also listed</b> Kiambethu Tea Farm · USD 180; Gatura Gardens Purple Tea Farm · USD 190; Browns Food · USD 160. These three are via Noah van.</p>
              </>
            ) : (
              <>
                <div className="experience-ticket-head"><span>Maasai Mara · Kichwa Tembo</span><strong>Sample package</strong></div>
                <div className="experience-safari-price"><b>USD 5,230</b><span>per person sharing</span></div>
                <div className="experience-safari-facts"><div><span>Duration</span><b>3 nights · 4 days</b></div><div><span>Validity</span><b>October–November</b></div></div>
                <p className="experience-ticket-label">Package includes</p>
                <ul className="experience-inclusions">
                  <li><Check aria-hidden="true" /> andBeyond Kichwa Tembo, meals and drinks</li>
                  <li><Check aria-hidden="true" /> Park entry, game-drive refreshments and two safari activities per day</li>
                  <li><Check aria-hidden="true" /> Return flights to Mara Kichwa Tembo</li>
                  <li><Check aria-hidden="true" /> Transfers to and from Wilson Airport and the lodge airstrip</li>
                  <li><Check aria-hidden="true" /> Emergency evacuation insurance from Kichwa Tembo and laundry</li>
                </ul>
                <p className="experience-validity-note">Validity year was not specified in the supplied brief.</p>
              </>
            )}
          </aside>
        </div>

        <div className="experience-bottomline">
          <span>{activeIndex === 0 ? "Image: Nairobi city view" : "Illustrative Pexels safari footage · not destination-specific"}</span>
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
