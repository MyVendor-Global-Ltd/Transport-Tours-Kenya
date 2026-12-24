import { ArrowRight } from "lucide-react";
import { imageCredits, type ImageName } from "../content/site";

const local: Record<string, { src: string; width: number; height: number }> = {
  farm: { src: "/images/kenyan-farm.webp", width: 1600, height: 1066 },
  jkia: { src: "/images/jkia-arrival.webp", width: 1500, height: 2000 },
};

export function Photo({ name, alt = "", sizes = "100vw", priority }: { name: ImageName; alt?: string; sizes?: string; priority?: boolean }) {
  const credit = imageCredits.find(item => item.name === name);
  const loading = priority ? "eager" : "lazy";
  if (!credit) return <img {...local[name]} alt={alt} loading={loading} decoding="async" />;
  const small = Math.round(800 * Math.min(1, credit.width / Math.max(credit.width, credit.height)));
  return <img src={`/images/kenya/${name}.webp`} srcSet={`/images/kenya/${name}-800.webp ${small}w, /images/kenya/${name}.webp ${credit.width}w`} sizes={sizes} width={credit.width} height={credit.height} alt={alt} loading={loading} fetchPriority={priority ? "high" : "auto"} decoding="async" />;
}

export const planHref = (params: { type?: "Transport" | "Tour" | "Both"; destination?: string } = {}) => {
  const query = new URLSearchParams(Object.entries(params).filter(([, v]) => v) as [string, string][]).toString();
  return `/plan-my-journey${query ? `?${query}` : ""}`;
};

export function Button({ href, children, variant = "solid" }: { href: string; children: React.ReactNode; variant?: "solid" | "ghost" | "link" }) {
  return <a className={`btn btn-${variant}`} href={href}><span>{children}</span><ArrowRight aria-hidden="true" /></a>;
}

/** Marks placeholder wording so nobody mistakes it for approved copy. */
export const Draft = ({ children = "Draft text" }: { children?: React.ReactNode }) => <span className="draft">{children}</span>;

export function Heading({ kicker, title, accent, children, as: Tag = "h2" }: { kicker: string; title: string; accent?: string; children?: React.ReactNode; as?: "h1" | "h2" }) {
  return (
    <header className="heading">
      <p className="kicker" data-reveal>{kicker}</p>
      <Tag data-reveal="title">{title}{accent && <> <em>{accent}</em></>}</Tag>
      {children && <div className="heading-copy" data-reveal>{children}</div>}
    </header>
  );
}

export function Hero({ image, alt, kicker, title, accent, children, size = "page" }: { image: ImageName; alt: string; kicker: string; title: string; accent?: string; children?: React.ReactNode; size?: "home" | "page" }) {
  return (
    <section className={`hero hero-${size}`}>
      <div className="hero-media" data-parallax><Photo name={image} alt={alt} priority /></div>
      <div className="wrap hero-inner">
        <p className="kicker">{kicker}</p>
        <h1><span className="line"><span>{title}</span></span>{accent && <span className="line"><span><em>{accent}</em></span></span>}</h1>
        {children && <div className="hero-copy">{children}</div>}
      </div>
    </section>
  );
}

export function Card({ href, image, eyebrow, title, meta, children }: { href: string; image: ImageName; eyebrow?: string; title: string; meta?: string; children?: React.ReactNode }) {
  return (
    <a className="card" href={href} data-reveal>
      <div className="card-media"><Photo name={image} sizes="(max-width: 700px) 100vw, 400px" /></div>
      {eyebrow && <p className="kicker">{eyebrow}</p>}
      <h3>{title}</h3>
      {children && <p className="card-text">{children}</p>}
      <p className="card-meta">{meta ?? "View"} <ArrowRight aria-hidden="true" /></p>
    </a>
  );
}

export function CtaBand({ image = "sky", href = planHref() }: { image?: ImageName; href?: string }) {
  return (
    <section className="cta-band">
      <div className="hero-media" data-parallax><Photo name={image} /></div>
      <div className="wrap">
        <p className="kicker">Plan My Journey</p>
        <h2 data-reveal="title">Where would you <em>like to go?</em></h2>
        <Button href={href}>Plan My Journey</Button>
      </div>
    </section>
  );
}
