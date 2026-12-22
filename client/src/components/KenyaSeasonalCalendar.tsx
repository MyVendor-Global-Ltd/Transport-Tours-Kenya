import { ArrowRight, MapPin, Sun } from "lucide-react";
import { useState } from "react";
import {
  KENYA_SEASONAL_DATA,
  MONTH_NAMES,
  MONTH_SHORT,
  type RegionId,
  type Season,
} from "@/data/kenyaSeasonalData";

type Props = {
  onPlan: (destination: string, monthName: string, monthIndex: number) => void;
};

const REGION_IMAGES: Record<RegionId, Record<Season, string>> = {
  "maasai-mara": {
    golden: "/images/safari-sunset.jpg",
    lush: "/images/safari-drive-poster.webp",
    transition: "/images/safari-vehicle.jpg",
  },
  "amboseli-tsavo": {
    golden: "/images/safari-drive-poster.webp",
    lush: "/images/safari-sunset.jpg",
    transition: "/images/safari-vehicle.jpg",
  },
  "kenyan-coast": {
    golden: "/images/coast.jpg",
    lush: "/images/coast-palms.jpg",
    transition: "/images/coast.jpg",
  },
  "mount-kenya": {
    golden: "/images/kenyan-farm.webp",
    lush: "/images/tea-harvest.webp",
    transition: "/images/kenyan-farm.webp",
  },
};

function monthRating(regionId: RegionId, monthIndex: number, season: Season) {
  const region = KENYA_SEASONAL_DATA.find(item => item.id === regionId);
  if (region?.peaks.some(peak => peak.months.includes(monthIndex))) return "Peak";
  if (season === "golden") return "Good";
  if (season === "transition") return "Shoulder";
  return "Green season";
}

export default function KenyaSeasonalCalendar({ onPlan }: Props) {
  const [regionId, setRegionId] = useState<RegionId>("maasai-mara");
  const [activeMonth, setActiveMonth] = useState(0);
  const region = KENYA_SEASONAL_DATA.find(item => item.id === regionId);
  if (!region) return null;

  const state = region.monthly[activeMonth];
  const peak = region.peaks.find(item => item.months.includes(activeMonth));
  const rating = monthRating(regionId, activeMonth, state.season);
  const image = REGION_IMAGES[regionId][state.season];

  return (
    <section id="kenya-seasonal-calendar" className="seasonal-calendar section-pad" aria-labelledby="calendar-title">
      <header className="calendar-heading">
        <div className="section-kicker light"><span>07</span><span className="kicker-line" /><span>Best time to travel</span></div>
        <h2 id="calendar-title">When the bush <em>shows off.</em></h2>
        <p>A month-by-month guide to Kenya’s wildlife calendar. Choose a safari region, then explore the season as it changes.</p>
      </header>

      <div className="calendar-regions" role="group" aria-label="Choose a safari region">
        {KENYA_SEASONAL_DATA.map(item => (
          <button
            key={item.id}
            type="button"
            className={`calendar-region${regionId === item.id ? " is-active" : ""}`}
            aria-pressed={regionId === item.id}
            onClick={() => setRegionId(item.id)}
          >
            <span>{item.name}</span><small>{item.tagline}</small>
          </button>
        ))}
      </div>

      <div className="calendar-explorer">
        <article className="calendar-feature" aria-live="polite" aria-atomic="true">
          <img key={`${regionId}-${state.season}`} src={image} alt={`${region.name} landscape in ${MONTH_NAMES[activeMonth]}`} />
          <div className="calendar-feature-wash" />
          <div className="calendar-feature-copy">
            <p className="calendar-feature-kicker"><MapPin aria-hidden="true" /> {region.name} <span>/</span> {MONTH_NAMES[activeMonth]}</p>
            <span className={`calendar-rating is-${rating.toLowerCase().replaceAll(" ", "-")}`}><Sun aria-hidden="true" /> {rating}</span>
            <h3>{peak?.label ?? `${MONTH_NAMES[activeMonth]} in ${region.name}`}</h3>
            <p>{state.description}</p>
            <button className="calendar-plan-link" type="button" onClick={() => onPlan(region.name, MONTH_NAMES[activeMonth], activeMonth)}>
              Plan this month <ArrowRight aria-hidden="true" />
            </button>
          </div>
          <span className="calendar-image-credit">Kenya, in season · TTK image library</span>
        </article>

        <div className="calendar-months" role="group" aria-label={`${region.name} month-by-month calendar`}>
          {MONTH_NAMES.map((month, index) => {
            const monthState = region.monthly[index];
            const monthPeak = region.peaks.some(item => item.months.includes(index));
            const label = monthRating(regionId, index, monthState.season);
            return (
              <button
                key={month}
                type="button"
                className={`calendar-month is-${monthState.season}${index === activeMonth ? " is-selected" : ""}${monthPeak ? " has-peak" : ""}`}
                aria-label={`${month}: ${monthState.label}, ${label}. ${monthState.description} Click to plan this month.`}
                aria-pressed={index === activeMonth}
                onPointerEnter={() => setActiveMonth(index)}
                onFocus={() => setActiveMonth(index)}
                onClick={() => onPlan(region.name, month, index)}
              >
                <span className="calendar-month-top"><span className="calendar-month-number">{String(index + 1).padStart(2, "0")}</span><span className="calendar-month-rating">{label}</span></span>
                <strong>{MONTH_SHORT[index]}</strong>
                <span className="calendar-month-season">{monthState.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <p className="calendar-caveat">Seasonal patterns are a guide, not a guarantee. Rainfall and wildlife movements vary by region and from year to year.</p>
    </section>
  );
}
