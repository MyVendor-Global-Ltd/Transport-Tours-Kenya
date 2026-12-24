import { Check } from "lucide-react";
import { useState } from "react";
import { Button, Card, CtaBand, Draft, Heading, Hero, Photo, planHref } from "../components/ui-kit";
import { company, faqs, fleet, imageCredits, posts } from "../content/site";

export function Fleet() {
  return (
    <>
      <Hero image="gamedrive" alt="Safari vehicles with raised roofs on a game drive" kicker="Fleet" title="The vehicles" accent="behind the journey." />
      {fleet.map((v, i) => (
        <section key={v.name} className={`section${i % 2 ? " sand" : ""}`}><div className={`wrap split${i % 2 ? " split-flip" : ""}`}>
          <figure className="wide" data-reveal><Photo name={v.image} alt={`${v.name}, illustrative photograph`} sizes="(max-width: 900px) 100vw, 50vw" /></figure>
          <div>
            <Heading kicker="Vehicle category" title={v.name}><p>{v.use}</p></Heading>
            <dl className="specs" data-reveal><div><dt>Seats</dt><dd>To be confirmed</dd></div><div><dt>Luggage</dt><dd>To be confirmed</dd></div><div><dt>Features</dt><dd>To be confirmed</dd></div></dl>
            <Button href={planHref({ type: "Transport", destination: v.name })}>Request this vehicle</Button>
          </div>
        </div></section>
      ))}
      <p className="wrap small">Photographs are illustrative and do not show the company’s own vehicles.</p>
      <CtaBand />
    </>
  );
}

export function About() {
  return (
    <>
      <Hero image="maasai" alt="Three Maasai in red and pink shukas outside a traditional house" kicker="About" title="The people" accent="behind the road." />
      <section className="section"><div className="wrap split">
        <Heading kicker="Who we are" title="Our story"><p className="lead">The company’s story goes here: how it began, where it is based and who travellers will meet. <Draft>To be written by the client</Draft></p></Heading>
        <figure className="tall" data-reveal><Photo name="plains" alt="Storm light over open grassland" sizes="(max-width: 900px) 100vw, 50vw" /></figure>
      </div></section>
      <section className="section dark"><div className="wrap">
        <Heading kicker="Why choose us" title="What matters" accent="to us."><p><Draft>Placeholders for the client’s values</Draft></p></Heading>
        <ol className="reasons">{["First value", "Second value", "Third value"].map(t => <li key={t} data-reveal><Check aria-hidden="true" /><h3>{t}</h3><p>A sentence in the company’s own words.</p></li>)}</ol>
      </div></section>
      <CtaBand />
    </>
  );
}

export function Blog() {
  const [lead, ...rest] = posts;
  return (
    <>
      <Hero image="sky" alt="A wide sky over the savannah" kicker="Blog" title="The" accent="journal." />
      <section className="section"><div className="wrap">
        <p className="notice">Layout preview: the articles below are placeholders, to be written by the client and published through the CMS.</p>
        <a className="feature light" href={`/blog/${lead.slug}`}><span className="feature-media"><Photo name={lead.image} sizes="(max-width: 900px) 100vw, 60vw" /></span><div><p className="kicker">{lead.category}</p><h3>{lead.title}</h3><p>Sample entry</p></div></a>
        <div className="grid grid-2">{rest.map(p => <Card key={p.slug} href={`/blog/${p.slug}`} image={p.image} eyebrow={p.category} title={p.title} meta="Read" />)}</div>
      </div></section>
      <CtaBand />
    </>
  );
}

export function Article({ slug }: { slug: string }) {
  const post = posts.find(p => p.slug === slug)!;
  return (
    <>
      <Hero image={post.image} alt="" kicker={`${post.category} · Sample article`} title={post.title} />
      <article className="section"><div className="wrap prose">
        <p className="lead">This is where the article’s introduction will appear.</p>
        <p>Body text, written and edited by the client. The layout supports paragraphs, subheadings, photographs and quotes.</p>
        <h2>A subheading</h2><p>A second block of text.</p>
        <figure className="banner"><Photo name="rift" alt="" /></figure>
        <blockquote>A highlighted line from the story.</blockquote>
        <Button href="/blog" variant="link">Back to the journal</Button>
      </div></article>
      <CtaBand />
    </>
  );
}

export function Contact() {
  return (
    <>
      <Hero image="buffalo" alt="A buffalo standing in green grass" kicker="Contact" title="Talk to" accent="us." />
      <section className="section"><div className="wrap">
        <div className="grid">
          <div className="panel"><h3>Plan a journey</h3><p>Transport, a tour or both.</p><Button href={planHref()}>Plan My Journey</Button></div>
          <div className="panel"><h3>Email</h3><p><a href={`mailto:${company.email}`}>{company.email}</a> <Draft>To be confirmed</Draft></p></div>
          <div className="panel"><h3>Phone & WhatsApp</h3><p>{company.phone || "To be confirmed"}</p></div>
          <div className="panel"><h3>Office</h3><p>{company.address} <Draft>Street address to be confirmed</Draft></p></div>
          <div className="panel"><h3>Social media</h3><p>To be confirmed</p></div>
          <div className="panel"><h3>Opening hours</h3><p>To be confirmed</p></div>
        </div>
      </div></section>
    </>
  );
}

const Page = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <section className="section text-page"><div className="wrap prose"><h1>{title}</h1>{children}</div></section>
);
const LegalDraft = () => <p className="notice"><strong>Draft.</strong> Not legally reviewed. Items in [brackets] are still to be confirmed.</p>;

export const Faqs = () => (
  <Page title="FAQs">{faqs.map(([q, a]) => <details className="faq" key={q}><summary>{q}</summary><p>{a}</p></details>)}<Button href={planHref()}>Plan My Journey</Button></Page>
);
export const Cancellation = () => (
  <Page title="Cancellation Policy"><LegalDraft /><h2>Cancellations by you</h2><p>[Notice periods and charges]</p><h2>Changes or cancellations by us</h2><p>[Conditions]</p><h2>Refunds</h2><p>[Method and timing]</p></Page>
);
export const Terms = () => (
  <Page title="Terms"><LegalDraft /><h2>Bookings</h2><p>Sending an enquiry is not a booking. A booking is confirmed only in writing.</p><h2>Prices</h2><p>Listed prices are starting or sample prices and are confirmed in your quote.</p><h2>Payment</h2><p>[Accepted methods, deposit and due dates]</p><h2>Liability and governing law</h2><p>[To be completed by the client’s lawyer]</p></Page>
);
export const Privacy = () => (
  <Page title="Privacy Policy">
    <LegalDraft />
    <h2>Who is responsible</h2><p>[Registered company name, address and number]. Contact: <a href={`mailto:${company.email}`}>{company.email}</a>.</p>
    <h2>What we collect</h2><p>Enquiry form: trip details, number of travellers, name, email and phone. Newsletter: your email and consent. The hosting provider processes technical data such as IP addresses to deliver and protect the site.</p>
    <h2>Why</h2><p>To answer your enquiry and, only with your consent, to send the newsletter.</p>
    <h2>Who receives it</h2><p>Vercel (hosting), Resend (email delivery) and, if enabled, HubSpot (customer records), which may process data outside your country.</p>
    <h2>Retention</h2><p>[Retention period]</p>
    <h2>Cookies</h2><p>Only essential storage: a short-lived security cookie when you submit a form, and a browser setting that remembers you closed the cookie notice.</p>
    <h2>Your rights</h2><p>You can ask to access, correct, delete or export your data, object or withdraw consent, and complain to your data protection authority.</p>
  </Page>
);
export const PhotoCredits = () => (
  <Page title="Photo Credits">
    <p>Photographs from Wikimedia Commons, resized and recompressed. Cropped on screen by the page layout.</p>
    <ul className="credits">{imageCredits.map(c => <li key={c.name}><a href={c.source} target="_blank" rel="noopener noreferrer">{c.title}</a> by {c.author}, {c.license}</li>)}</ul>
    <p>The farm photograph on the Browns Food pages is from Pexels.</p>
  </Page>
);
