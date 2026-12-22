import { ArrowRight } from "lucide-react";
import { useState, useRef, useEffect, useCallback } from "react";
import { TESTIMONIALS, TESTIMONIALS_META } from "@/data/testimonialsData";

const stars = (rating: number) =>
  Array.from({ length: 5 }, (_, i) => (
    <span
      key={i}
      className="text-[10px]"
      aria-hidden="true"
    >
      {i < rating ? "★" : "☆"}
    </span>
  ));

const initials = (name: string) =>
  name
    .split(" ")
    .map(part => part[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

export default function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const scrollRef = useRef<HTMLDivElement>(null);

  const visibleCount = useCallback(() => {
    if (typeof window === "undefined") return 2;
    return window.innerWidth < 768 ? 1 : 2;
  }, []);

  const maxIndex = Math.max(0, TESTIMONIALS.length - visibleCount());

  useEffect(() => {
    if (activeIndex > maxIndex) setActiveIndex(maxIndex);
  }, [activeIndex, maxIndex]);

  const scrollBy = useCallback((dir: number) => {
    const el = scrollRef.current;
    if (!el) return;
    const step = el.clientWidth / visibleCount();
    el.scrollBy({ left: dir * step, behavior: "smooth" });
    setActiveIndex(prev => {
      const next = Math.min(Math.max(prev + dir, 0), maxIndex);
      return next;
    });
  }, [visibleCount, maxIndex]);

  return (
    <section
      id="testimonials"
      className="testimonials-section min-h-[100vh] flex flex-col"
      aria-labelledby="testimonials-title"
    >
      <div className="testimonials-wrap flex flex-col lg:flex-row">
        {/* Left anchor column — story intro */}
        <div className="testimonials-anchor flex flex-col justify-center px-6 lg:px-12 py-12 lg:py-24 w-full lg:w-1/3 border-r border-white/10">
          <div className="testimonials-eyebrow flex items-center gap-2 mb-6">
            <span className="w-3 h-[1px] bg-amber-600 block" />
            <span className="text-[0.7rem] font-mono font-bold text-amber-500 tracking-widest uppercase">
              — from our travellers
            </span>
          </div>
          <h2 id="testimonials-title" className="testimonials-headline mb-8 leading-[1.05]">
            What they<span className="italic text-amber-500"> took home.</span>
          </h2>
          <p className="testimonials-intro text-sand/60 text-sm font-mono leading-relaxed mb-10 max-w-[26ch]">
            Every journey leaves something behind — a sight, a sound, a moment that stays. Here&rsquo;s what our travellers carried with them.
          </p>
          <div className="testimonials-rating mb-10 flex items-baseline gap-3">
            <span className="text-[4rem] font-display font-bold text-white tracking-tight">
              {TESTIMONIALS_META.rating}
            </span>
            <div className="flex items-center gap-0.5">{stars(5)}</div>
            <span className="text-xs font-mono text-sand/70 tracking-wider uppercase">
              {TESTIMONIALS_META.reviewCount} reviews · {TESTIMONIALS_META.platform}
            </span>
          </div>
          <a
            href="#enquire"
            className="testimonials-readall inline-flex items-center gap-2 text-xs font-mono font-bold text-amber-500 uppercase tracking-wider hover:text-amber-400 transition-colors"
          >
            read all reviews <ArrowRight className="w-3 h-3" />
          </a>
          <div className="mt-auto pt-12">
            <div className="testimonials-badge inline-flex items-center gap-3 px-5 py-3 rounded-lg border border-white/10 bg-white/5 backdrop-blur-sm">
              <div className="flex items-center justify-center w-6 h-6 rounded-full border border-amber-500/30 text-amber-400 text-[10px] font-bold">
                TA
              </div>
              <div>
                <div className="text-[0.65rem] font-mono text-sand/50 uppercase tracking-wider">
                  tripadvisor verified
                </div>
                <div className="flex items-baseline gap-1 mt-0.5">
                  <span className="text-sm font-bold text-white">{TESTIMONIALS_META.rating}</span>
                  <span className="text-[10px] text-amber-500">{stars(5).map(s => <span key={s}>{s}</span>)}</span>
                  <span className="text-xs text-sand/50 font-mono">{TESTIMONIALS_META.reviewCount} reviews</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right cards column — story cards */}
        <div className="testimonials-cards flex-1 p-6 lg:p-12 py-12 lg:py-24 overflow-hidden relative">
          <div className="testimonials-scroll flex gap-8 px-2" ref={scrollRef}>
            {TESTIMONIALS.map((t, i) => (
              <article
                key={t.id}
                className="testimonial-card flex-none w-[420px] shrink-0 rounded-xl border border-white/10 bg-white/5 p-8 backdrop-blur-sm transition-all group"
              >
                <div className="testimonial-quote-mark absolute top-6 left-6 text-[5rem] font-display font-black text-white/10 -z-10 select-none pointer-events-none">
                  &ldquo;
                </div>
                <div className="flex items-end gap-1 mb-8">{stars(t.rating)}</div>
                <p className="testimonial-quote text-sand/90 text-lg leading-relaxed font-serif mb-8 italic">
                  {t.quote}
                </p>
                <div className="testimonial-attribution flex items-start gap-3">
                  <div className="testimonial-avatar flex shrink-0 items-center justify-center w-8 h-8 rounded-full border border-amber-500/30 bg-amber-500/10 text-amber-400 text-[10px] font-bold font-mono">
                    {initials(t.name)}
                  </div>
                  <div>
                    <span className="testimonial-name block text-sm font-bold text-white leading-tight">
                      {t.name}
                    </span>
                    <span className="testimonial-origin block text-xs text-sand/50 font-mono mt-0.5">
                      {t.origin} &middot; {t.trip}
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
          {TESTIMONIALS.length > visibleCount() && (
            <>
              <button
                onClick={() => scrollBy(-1)}
                className="absolute left-4 top-1/2 -translate-y-1/2 p-2 rounded-full border border-white/20 bg-white/5 text-white hover:bg-amber-600 hover:text-white transition-colors z-10"
                aria-label="Previous reviews"
              >
                <ArrowRight className="w-4 h-4 rotate-180" />
              </button>
              <button
                onClick={() => scrollBy(1)}
                className="absolute right-4 top-1/2 -translate-y-1/2 p-2 rounded-full border border-white/20 bg-white/5 text-white hover:bg-amber-600 hover:text-white transition-colors z-10"
                aria-label="Next reviews"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
