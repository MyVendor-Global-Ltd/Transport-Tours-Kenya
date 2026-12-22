"use client";

import {
  ArrowRight,
  MapPin,
  Play,
  Sun,
  Mountain,
} from "lucide-react";
import { useState, useEffect, useCallback, useRef } from "react";
import {
  KENYA_SEASONAL_DATA,
  MONTH_NAMES,
  MONTH_SHORT,
  SEASON_LABELS,
  type RegionId,
  type PeakWindow,
  type SeasonalState,
} from "@/data/kenyaSeasonalData";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

type Season = "lush" | "golden" | "transition";

function seasonColor(season: Season): string {
  switch (season) {
    case "lush":
      return "#2d6a4f";
    case "golden":
      return "#b4844c";
    case "transition":
      return "#6b8e5a";
  }
}

function PeakMarker({ peak }: { peak: PeakWindow }) {
  return (
    <div className="relative group">
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1546519638-68e109498ee3?w=200&q=80')] bg-cover bg-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-full" />
      <div className="relative z-10 flex size-6 items-center justify-center rounded-full border-2 border-white/90 bg-white/10 backdrop-blur-sm hover:bg-white/20 transition-all group-hover:scale-110 group-hover:ring-2 group-hover:ring-white/40">
        <MapPin className="size-3 text-white" />
      </div>
    </div>
  );
}

function MonthCell({
  monthIndex,
  region,
  state,
  peaks,
  isMobile,
  onPeakSelect,
}: {
  monthIndex: number;
  region: RegionId;
  state: SeasonalState;
  peaks: PeakWindow[];
  isMobile: boolean;
  onPeakSelect: (peak: PeakWindow) => void;
}) {
  const [hovered, setHovered] = useState(false);
  const peak = peaks[0];

  return (
    <div
      className={cn(
        "group relative flex flex-col h-full rounded-xl overflow-hidden border border-white/10 cursor-pointer transition-all duration-300",
        hovered && "ring-2 ring-white/30 shadow-lg",
        isMobile ? "min-h-[220px]" : "min-h-[260px]"
      )}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: state.gradient,
        backgroundImage:
          state.gradient +
          ", radial-gradient(circle at 50% 50%, rgba(255,255,255,0.06) 0%, transparent 70%)",
      }}
    >
      <div className="absolute inset-0 bg-black/10 group-hover:bg-black/5 transition-colors" />
      <div className="relative z-10 p-4 flex flex-col h-full">
        <div className="flex items-center justify-between mb-2">
          <span className="text-[0.65rem] font-medium tracking-wider text-white/90 uppercase">
            {MONTH_SHORT[monthIndex]}
          </span>
          {peak && (
            <Badge
              className="bg-white/20 text-white border-white/30 px-2 py-0.5 text-[0.55rem] uppercase tracking-wider"
            >
              PEAK
            </Badge>
          )}
        </div>
        <div className="flex-1" />
        <div className="flex items-end justify-between mt-2">
          <span className="text-[0.75rem] font-semibold text-white">
            {state.label}
          </span>
          {hovered && peak && (
            <button
              className="flex items-center gap-1.5 text-white/90 hover:text-white transition-colors"
              onClick={event => event.stopPropagation()}
              onMouseEnter={() => onPeakSelect(peak)}
            >
              <Play className="size-3" /> View details
            </button>
          )}
        </div>
      </div>
      {hovered && peaks.length > 0 && (
        <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 via-black/40 to-transparent">
          <p className="text-[0.7rem] text-white/80 leading-tight mb-2">
            {peak.label}
          </p>
          <button
            className="w-full py-1.5 px-3 rounded bg-white text-ink text-[0.65rem] font-semibold uppercase tracking-wider hover:bg-coral hover:text-white transition-colors"
            onClick={event => {
              event.stopPropagation();
              onPeakSelect(peak);
            }}
          >
            {peak.cta}
          </button>
        </div>
      )}
    </div>
  );
}

export default function KenyaSeasonalCalendar() {
  const [regionId, setRegionId] = useState<RegionId>("maasai-mara");
  const [isMobile, setIsMobile] = useState(false);
  const [selectedPeak, setSelectedPeak] = useState<PeakWindow | null>(null);
  const hoverTimer = useRef<number | null>(null);

  const region = KENYA_SEASONAL_DATA.find(r => r.id === regionId);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 800px)");
    setIsMobile(mq.matches);
    const handler = () => setIsMobile(mq.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  const handlePeakSelect = useCallback((peak: PeakWindow) => {
    setSelectedPeak(peak);
  }, []);

  if (!region) return null;

  const monthCells = MONTH_NAMES.map((_, index) => {
    const state = region.monthly[index];
    const peaks = region.peaks.filter(p => p.months.includes(index));
    return (
      <MonthCell
        key={index}
        monthIndex={index}
        region={regionId}
        state={state}
        peaks={peaks}
        isMobile={isMobile}
        onPeakSelect={handlePeakSelect}
      />
    );
  });

  return (
    <section id="kenya-seasonal-calendar" className="seasonal-calendar section-pad" aria-labelledby="calendar-title">
      <div className="calendar-header section-pad" style={{ paddingTop: 0 }}>
        <div className="section-kicker light"><span>07</span><span className="kicker-line" /><span>Kenya by season</span></div>
        <h2 id="calendar-title" className="mb-6">
          When to<br /><em>visit Kenya.</em>
        </h2>
        <p className="text-muted max-w-2xl mb-8">
          An aerial view of how Kenya&rsquo;s landscape shifts across the year,
          with peak safari windows and transport triggers for each region.
        </p>

        {/* Region selector */}
        <div className="flex flex-wrap gap-2 mb-8">
          {KENYA_SEASONAL_DATA.map(r => (
            <button
              key={r.id}
              type="button"
              onClick={() => setRegionId(r.id)}
              className={cn(
                "px-4 py-2 rounded-full text-[0.65rem] font-medium uppercase tracking-wider transition-all border",
                regionId === r.id
                  ? "bg-white text-ink border-white shadow-md"
                  : "bg-white/10 text-white/70 border-white/20 hover:bg-white/20 hover:text-white"
              )}
            >
              {r.name}
            </button>
          ))}
        </div>

        {/* Legend */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          {Object.entries(SEASON_LABELS).map(([season, info]) => (
            <div
              key={season}
              className="p-4 rounded-xl border border-white/10 bg-white/5"
            >
              <div className="w-3 h-3 rounded-full mb-2" style={{ backgroundColor: seasonColor(season as Season) }} />
              <h3 className="text-sm font-semibold text-white mb-1">{info.label}</h3>
              <p className="text-xs text-white/60 leading-relaxed">{info.description}</p>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between mb-6">
          <span className="text-xs font-medium text-white/70 uppercase tracking-wider">
            Peak safari windows
          </span>
          <Badge className="bg-white/10 text-white border-white/20 px-2 py-0.5 text-[0.6rem]">
            Peak marker
          </Badge>
        </div>
      </div>

      {isMobile ? (
        <div className="calendar-mobile overflow-x-auto pb-8 snap-x snap-mandatory -space-x-2">
          {monthCells.map((cell, index) => (
            <div key={index} className="snap-start shrink-0 w-[260px] mx-1">
              {cell}
            </div>
          ))}
        </div>
      ) : (
        <div className="calendar-grid grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {monthCells}
        </div>
      )}

      {selectedPeak && (
        <Dialog open={true} onOpenChange={open => { if (!open) setSelectedPeak(null); }}>
          <DialogTrigger asChild>
            <button className="sr-only" />
          </DialogTrigger>
          <DialogContent className="bg-paper text-ink max-w-lg p-0 rounded-2xl shadow-2xl border border-line">
            <DialogHeader>
              <DialogTitle className="text-2xl font-display uppercase tracking-tighter">
                {selectedPeak.label}
              </DialogTitle>
              <DialogDescription className="text-muted mt-2">
                {selectedPeak.trigger}
              </DialogDescription>
            </DialogHeader>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-0 divide-y md:divide-y-0 md:divide-x border-line/50">
              <div className="p-6">
                <div className="flex items-center gap-2 mb-3 text-ink/70 text-xs font-medium uppercase tracking-wider">
                  <Sun className="size-4" /> Landscape &amp; visibility
                </div>
                <p className="text-sm leading-relaxed mb-4">{selectedPeak.landscape}</p>
                <div className="relative h-32 rounded-xl overflow-hidden border border-line/50">
                  <img
                    src={selectedPeak.image}
                    alt={selectedPeak.imageAlt}
                    className="w-full h-full object-cover"
                    loading="lazy"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.style.display = "none";
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-ink/20 to-transparent flex items-center justify-center">
                    <div className="text-center text-white/80">
                      <div className="w-12 h-12 rounded-full bg-white/10 mx-auto mb-2 backdrop-blur-sm border border-white/20">
                        <MapPin className="size-5 mx-auto" />
                      </div>
                      <div className="text-xs font-medium">{selectedPeak.label}</div>
                    </div>
                  </div>
                  <div className="absolute bottom-2 left-2 right-2 text-xs text-white/90 font-medium">
                    Photo: {selectedPeak.imageCredit}
                  </div>
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-center gap-2 mb-3 text-ink/70 text-xs font-medium uppercase tracking-wider">
                  <Mountain className="size-4" /> Tours &amp; transport
                </div>
                <p className="text-sm leading-relaxed text-muted mb-6">
                  Plan your visit during this peak window with coordinated
                  transport and safari packages.
                </p>
                <Button
                  className="w-full bg-ink text-white hover:bg-forest"
                  onClick={() => {
                    setSelectedPeak(null);
                    window.location.href = "/?journey=" + encodeURIComponent(selectedPeak.label) + "#enquire";
                  }}
                >
                  {selectedPeak.cta} <ArrowRight className="ml-2 size-4" />
                </Button>
              </div>
            </div>
            <DialogFooter>
              <button
                onClick={() => setSelectedPeak(null)}
                className="w-full py-3 rounded-lg border border-line/50 text-ink font-medium hover:bg-accent"
              >
                Close
              </button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}
    </section>
  );
}
