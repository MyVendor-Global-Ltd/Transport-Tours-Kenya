import { Check, Minus } from "lucide-react";
import KenyaSeasonalCalendar from "../components/KenyaSeasonalCalendar";
import { Button, Card, CtaBand, Draft, Heading, Hero, Photo, planHref } from "../components/ui-kit";
import { destinations, excursions, itinerary, safaris, type Destination } from "../content/site";
import "../styles/calendar.css";

export function ToursOverview() {
  return (
    <>
      <Hero image="balloon" alt="A hot air balloon over the Maasai Mara" kicker="Tours" title="See the country" accent="at your pace." />
      <section className="section"><div className="wrap"><div className="grid grid-2">
        <Card href="/safaris" image="lions" title="Safaris">Multi-day packages with full itineraries.</Card>
        <Card href="/day-excursions" image="giraffes" title="Day Excursions">Six trips from Nairobi.</Card>
        <Card href="/destinations" image="beach" title="Destinations">From the Mara to the coast.</Card>
        <Card href="/custom-journeys" image="track" title="Custom Journeys">Tell us your dates and ideas.</Card>
      </div></div></section>
      <CtaBand href={planHref({ type: "Tour" })} />
    </>
  );
}

export function Safaris() {
  return (
    <>
      <Hero image="lions" alt="Three lions resting in the shade" kicker="Safaris" title="Into the" accent="wild." />
      <section className="section"><div className="wrap">
        <Heading kicker="Compare the packages" title="Two journeys" />
        <div className="compare">{safaris.map(s => (
          <article key={s.slug} data-reveal>
            <div className="card-media"><Photo name={s.image} sizes="(max-width: 800px) 100vw, 50vw" /></div>
            <h3>{s.title}</h3>
            <dl><div><dt>Price</dt><dd>{s.price}</dd></div><div><dt>Duration</dt><dd>{s.duration}</dd></div><div><dt>Validity</dt><dd>{s.validity}</dd></div><div><dt>Stay</dt><dd>{s.stay}</dd></div></dl>
            <Button href={`/safaris/${s.slug}`}>Full details</Button>
          </article>
        ))}</div>
      </div></section>
      <KenyaSeasonalCalendar onPlan={(destination, month) => window.location.assign(planHref({ type: "Tour", destination: `${destination} (${month})` }))} />
      <CtaBand href={planHref({ type: "Tour" })} />
    </>
  );
}

export function SafariDetail({ slug }: { slug: string }) {
  const safari = safaris.find(s => s.slug === slug)!;
  const long = slug === "magical-kenya-13-days";
  const href = planHref({ type: "Tour", destination: safari.title });
  return (
    <>
      <Hero image={safari.image} alt={`${safari.title}: illustrative photograph`} kicker={`${safari.duration} · ${safari.validity}`} title={long ? "Magical Kenya." : "Maasai Mara."} accent={long ? "Thirteen days." : "Kichwa Tembo."}>
        <p className="price">{safari.price}</p><Button href={href}>Enquire about this safari</Button>
      </Hero>
      <dl className="facts wrap"><div><dt>Price</dt><dd>{safari.price}</dd></div><div><dt>Duration</dt><dd>{safari.duration}</dd></div><div><dt>Validity</dt><dd>{safari.validity}</dd></div><div><dt>{long ? "Route" : "Accommodation"}</dt><dd>{safari.stay}</dd></div></dl>
      {long ? (
        <section className="section"><div className="wrap">
          <Heading kicker="Day by day" title="The full" accent="itinerary." />
          <p className="notice" data-reveal><strong>To be confirmed:</strong> the Day 6 description names Sarova Lion Hill Game Lodge, while the inclusions list one night at Lake Naivasha Sopa Lodge. Both are kept exactly as supplied.</p>
          <ol className="timeline">{itinerary.map((day, i) => (
            <li key={day.title} data-reveal>
              <details open={i === 0}>
                <summary><i>Day {i + 1}</i><h3>{day.title}</h3><span aria-hidden="true" /></summary>
                <div className="day-body"><div>{day.text.map(p => <p key={p}>{p}</p>)}</div><figure><Photo name={day.image} alt="" sizes="(max-width: 800px) 100vw, 360px" /></figure></div>
              </details>
            </li>
          ))}</ol>
        </div></section>
      ) : (
        <section className="section"><div className="wrap split">
          <Heading kicker="Package description" title="A safari of a" accent="lifetime."><p className="lead">{safari.description}</p></Heading>
          <figure className="tall" data-reveal><Photo name="elephant" alt="An elephant walking across the Mara" sizes="(max-width: 900px) 100vw, 50vw" /></figure>
        </div></section>
      )}
      <section className="section sand"><div className="wrap split">
        <div><Heading kicker="Inclusions" title="What’s included" /><ul className="ticks">{safari.includes.map(x => <li key={x}><Check aria-hidden="true" />{x}</li>)}</ul></div>
        <div>
          {safari.excludes.length > 0 && <><Heading kicker="Exclusions" title="Not included" /><ul className="ticks">{safari.excludes.map(x => <li key={x}><Minus aria-hidden="true" />{x}</li>)}</ul></>}
          <div className="panel" data-reveal><h3>{safari.price}</h3><p>Valid {safari.validity}. Availability is confirmed with your quote.</p><Button href={href}>Plan My Journey</Button></div>
        </div>
      </div></section>
      <CtaBand href={href} />
    </>
  );
}

export function DayExcursions() {
  return (
    <>
      <Hero image="giraffes" alt="Two giraffes in Nairobi National Park" kicker="Day excursions" title="One good" accent="day out." />
      <section className="section"><div className="wrap">
        <Heading kicker="From Nairobi" title="Six experiences" />
        <div className="grid">{excursions.map(e => <Card key={e.slug} href={`/day-excursions/${e.slug}`} image={e.image} eyebrow={e.price} title={e.title}>{e.description.split(/(?<=\.) /)[0]}</Card>)}</div>
      </div></section>
      <CtaBand href={planHref({ type: "Tour" })} image="tealand" />
    </>
  );
}

export function ExcursionDetail({ slug }: { slug: string }) {
  const item = excursions.find(e => e.slug === slug)!;
  const href = planHref({ type: "Tour", destination: item.title });
  return (
    <>
      <Hero image={item.image} alt={`${item.title}: illustrative photograph`} kicker="Day excursion" title={item.title}><p className="price">{item.price}</p><Button href={href}>Enquire about this day</Button></Hero>
      <section className="section"><div className="wrap split">
        <div><Heading kicker="The experience" title="Your day" /><p className="lead" data-reveal>{item.description}</p></div>
        <aside className="panel" data-reveal>
          <h3>{item.price}</h3>
          <h4><Check aria-hidden="true" /> Includes</h4><p>{item.includes}</p>
          <h4><Minus aria-hidden="true" /> Excludes</h4><p>{item.excludes}</p>
          <Button href={href}>Plan My Journey</Button>
        </aside>
      </div></section>
      <section className="section sand"><div className="wrap"><Heading kicker="Keep exploring" title="Other day trips" /><div className="rail">{excursions.filter(e => e !== item).map(e => <Card key={e.slug} href={`/day-excursions/${e.slug}`} image={e.image} eyebrow={e.price} title={e.title} />)}</div></div></section>
      <CtaBand href={href} />
    </>
  );
}

export function Destinations() {
  return (
    <>
      <Hero image="rhinos" alt="Two rhinos grazing with Mount Kenya behind" kicker="Destinations" title="Where we" accent="take you." />
      <section className="section"><div className="wrap"><div className="grid">{destinations.map(d => <Card key={d.slug} href={`/destinations/${d.slug}`} image={d.image} eyebrow={d.region} title={d.name}>{d.summary}</Card>)}</div></div></section>
      <CtaBand />
    </>
  );
}

export function DestinationDetail({ destination: d }: { destination: Destination }) {
  return (
    <>
      <Hero image={d.image} alt={`${d.name}: illustrative photograph`} kicker={d.region} title={d.name} />
      <section className="section"><div className="wrap split">
        <Heading kicker="Destination" title={d.name}><p className="lead">{d.summary} <Draft /></p></Heading>
        <div className="panel" data-reveal><h3>Journeys that go here</h3>{d.links.map(l => <Button key={l.href} href={l.href} variant="link">{l.label}</Button>)}<Button href={planHref({ type: "Tour", destination: d.name })}>Plan a visit</Button></div>
      </div></section>
      <CtaBand href={planHref({ type: "Tour", destination: d.name })} />
    </>
  );
}

export function CustomJourneys() {
  return (
    <>
      <Hero image="track" alt="A safari vehicle on a track across the plains" kicker="Custom journeys" title="Your route," accent="your dates."><Button href={planHref({ type: "Both" })}>Start planning</Button></Hero>
      <section className="section"><div className="wrap">
        <Heading kicker="How it starts" title="Three simple steps"><p><Draft /></p></Heading>
        <ol className="reasons light">{[["Share", "Tell us the places, dates and number of travellers."], ["Review", "We reply with a proposed route and quote."], ["Confirm", "Nothing is booked until you agree."]].map(([t, x], i) => <li key={t} data-reveal><i>0{i + 1}</i><h3>{t}</h3><p>{x}</p></li>)}</ol>
      </div></section>
      <CtaBand href={planHref({ type: "Both" })} />
    </>
  );
}
