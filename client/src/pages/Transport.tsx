import { Button, Card, CtaBand, Draft, Heading, Hero, Photo, planHref } from "../components/ui-kit";
import { services, type Service } from "../content/site";

export function TransportOverview() {
  return (
    <>
      <Hero image="highway" alt="An open highway crossing the Kenyan savannah" kicker="Transport" title="Get there" accent="comfortably." />
      <section className="section"><div className="wrap">
        <Heading kicker="Services" title="Five ways" accent="we move you." />
        <div className="grid">{services.map(s => <Card key={s.slug} href={`/transport/${s.slug}`} image={s.image} title={s.title}>{s.summary}</Card>)}</div>
      </div></section>
      <CtaBand href={planHref({ type: "Transport" })} image="rift" />
    </>
  );
}

export function TransportService({ service }: { service: Service }) {
  const href = planHref({ type: "Transport", destination: service.title });
  return (
    <>
      <Hero image={service.image} alt={`${service.title}: illustrative photograph`} kicker="Transport" title={service.title}><Button href={href}>Enquire now</Button></Hero>
      <section className="section"><div className="wrap split">
        <Heading kicker="The service" title={service.title}><p className="lead">{service.summary} <Draft /></p></Heading>
        <div className="panel" data-reveal>
          <h3>Tell us</h3>
          <ul className="ticks"><li>Pick-up and drop-off points</li><li>Dates and times</li><li>Number of adults and children</li><li>Luggage or special requests</li></ul>
          <Button href={href}>Plan this transfer</Button>
        </div>
      </div></section>
      <section className="section sand"><div className="wrap">
        <Heading kicker="Also in transport" title="Other services" />
        <div className="rail">{services.filter(s => s !== service).map(s => <Card key={s.slug} href={`/transport/${s.slug}`} image={s.image} title={s.title} />)}</div>
      </div></section>
      <section className="section center"><div className="wrap"><figure className="banner" data-reveal><Photo name="track" alt="A safari vehicle on a track through dry grass" /></figure></div></section>
      <CtaBand href={href} image="rift" />
    </>
  );
}
