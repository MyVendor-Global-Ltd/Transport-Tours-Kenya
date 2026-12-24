import { Check } from "lucide-react";
import { Button, Card, CtaBand, Draft, Heading, Hero, Photo, planHref } from "../components/ui-kit";
import { destinations, excursions, fleet, safaris, services } from "../content/site";

const reasons = [
  ["One enquiry", "Ask for transport, a tour, or both in the same form."],
  ["Clear packages", "Sample prices are shown with what is included and excluded."],
  ["Your own route", "Start from a listed journey or ask for a custom one."],
];

export default function Home() {
  return (
    <>
      <Hero size="home" image="hero" alt="A safari Land Cruiser stops near a lion in tall golden grass, Maasai Mara" kicker="Transport & tours in Kenya" title="Go further." accent="We’ll handle the road.">
        <p>Safaris, day excursions and private transport, planned around your dates.</p>
        <div className="actions"><Button href={planHref()}>Plan My Journey</Button><Button href="/safaris" variant="ghost">See the safaris</Button></div>
      </Hero>

      <section className="section welcome">
        <div className="wrap split">
          <Heading kicker="Karibu · Welcome" title="Kenya, from the airport road" accent="to the open plains."><p>Tell us where you want to be. <Draft /></p></Heading>
          <figure className="tall" data-reveal><Photo name="acacia" alt="A lone acacia on the Maasai Mara plains" sizes="(max-width: 900px) 100vw, 50vw" /></figure>
        </div>
      </section>

      <section className="section sand">
        <div className="wrap split split-flip">
          <figure className="wide" data-reveal><Photo name="cruiser" alt="A green safari Land Cruiser on the road in Kenya" sizes="(max-width: 900px) 100vw, 50vw" /></figure>
          <Heading kicker="Who we are" title="Drivers, vehicles" accent="and journeys.">
            <p>This space is reserved for the company’s own story: who you are, where you are based and how you work. <Draft>To be written by the client</Draft></p>
            <Button href="/about" variant="link">About us</Button>
          </Heading>
        </div>
      </section>

      <section className="section dark">
        <div className="wrap">
          <Heading kicker="Why choose us" title="Made to be" accent="simple to plan."><p><Draft>Draft points, to be confirmed</Draft></p></Heading>
          <ol className="reasons">{reasons.map(([title, text]) => <li key={title} data-reveal><Check aria-hidden="true" /><h3>{title}</h3><p>{text}</p></li>)}</ol>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <Heading kicker="Where we take you" title="Five landscapes," accent="one country." />
          <div className="mosaic">{destinations.slice(0, 5).map(d => (
            <a key={d.slug} className="tile" href={`/destinations/${d.slug}`} data-reveal>
              <Photo name={d.image} sizes="(max-width: 800px) 100vw, 50vw" />
              <span><small>{d.region}</small><strong>{d.name}</strong></span>
            </a>
          ))}</div>
          <Button href="/destinations" variant="link">All destinations</Button>
        </div>
      </section>

      <section className="section sand">
        <div className="wrap">
          <Heading kicker="Day excursions" title="Out in the morning," accent="back by evening." />
          <div className="rail">{excursions.map(e => <Card key={e.slug} href={`/day-excursions/${e.slug}`} image={e.image} eyebrow={e.price} title={e.title} />)}</div>
          <Button href="/day-excursions" variant="link">All day excursions</Button>
        </div>
      </section>

      <section className="section dark">
        <div className="wrap">
          <Heading kicker="Signature safaris" title="Longer days," accent="wider country." />
          {safaris.map(s => (
            <article className="feature" key={s.slug} data-reveal>
              <a href={`/safaris/${s.slug}`} className="feature-media" tabIndex={-1} aria-hidden="true"><Photo name={s.image} sizes="(max-width: 900px) 100vw, 60vw" /></a>
              <div>
                <p className="kicker">{s.duration} · {s.validity}</p>
                <h3>{s.title}</h3>
                <p className="price">{s.price}</p>
                <Button href={`/safaris/${s.slug}`} variant="ghost">Read the itinerary</Button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="wrap split">
          <Heading kicker="Transport services" title="The road," accent="taken care of."><Button href="/transport" variant="link">All transport services</Button></Heading>
          <ul className="index-list">{services.map((s, i) => (
            <li key={s.slug} data-reveal><a href={`/transport/${s.slug}`}><i>0{i + 1}</i><span>{s.title}</span><Photo name={s.image} sizes="160px" /></a></li>
          ))}</ul>
        </div>
      </section>

      <section className="section sand">
        <div className="wrap">
          <Heading kicker="Fleet highlight" title="Built for" accent="Kenyan roads." />
          <div className="duo">{fleet.map(v => <Card key={v.name} href="/fleet" image={v.image} title={v.name} meta="See the fleet">{v.use}</Card>)}</div>
        </div>
      </section>

      {__SHOW_SAMPLES__ && <SampleReviews />}
      <CtaBand />
    </>
  );
}

// Preview-only layout: left out of the build once SITE_INDEXABLE=true. Replace with real guest reviews.
function SampleReviews() {
  return (
    <section className="section sand">
      <div className="wrap">
      <Heading kicker="Guest reviews" title="What guests" accent="will say." />
      <p><Draft>Sample layout: these are not real reviews</Draft></p>
      <div className="samples">
        {["an airport transfer", "a day excursion", "a safari"].map(topic => (
          <figure key={topic}>
            <blockquote>A guest’s own words about {topic} will appear here.</blockquote>
            <figcaption>Sample review · Guest name</figcaption>
          </figure>
        ))}
      </div>
      </div>
    </section>
  );
}
