import { ChevronDown, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { company, destinations, excursions, nav, safaris } from "../content/site";
import { fullTitle, routes } from "../content/routes";
import { postForm } from "../lib/api";
import { useMotion } from "../lib/motion";
import CookieNotice from "./CookieNotice";
import { planHref } from "./ui-kit";

const Brand = () => (
  <a className="brand" href="/" aria-label="Transport & Tours Kenya, home">
    <svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="19" fill="none" stroke="currentColor" strokeWidth="1.2" /><path d="M4 27c6-1 9-9 16-9s9 6 16 4" fill="none" stroke="currentColor" strokeWidth="1.2" /><circle cx="26" cy="13" r="3.5" fill="var(--clay)" /></svg>
    <span>Transport <i>&amp;</i> Tours<small>Kenya</small></span>
  </a>
);

function Header({ path }: { path: string }) {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  useEffect(() => {
    const update = () => setSolid(window.scrollY > 24);
    const escape = (event: KeyboardEvent) => { if (event.key === "Escape") { setOpen(false); (document.activeElement as HTMLElement | null)?.blur(); } };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("keydown", escape);
    return () => { window.removeEventListener("scroll", update); window.removeEventListener("keydown", escape); };
  }, []);
  useEffect(() => { document.body.classList.toggle("menu-open", open); }, [open]);
  const current = (href: string) => (href === path || (href !== "/" && path.startsWith(`${href}/`)) ? "page" : undefined);
  return (
    <header className={`site-header${solid || open ? " is-solid" : ""}`}>
      <Brand />
      <nav className="desktop-nav" aria-label="Main">
        {nav.map(item => item.children ? (
          <div className="has-menu" key={item.label}>
            <a href={item.href} aria-current={current(item.href)}>{item.label} <ChevronDown aria-hidden="true" /></a>
            <ul>{item.children.map(child => <li key={child.href}><a href={child.href} aria-current={current(child.href)}>{child.label}</a></li>)}</ul>
          </div>
        ) : <a key={item.label} href={item.href} aria-current={current(item.href)}>{item.label}</a>)}
      </nav>
      <a className="header-cta" href={planHref()}>Plan My Journey</a>
      <button type="button" className="menu-button" aria-expanded={open} aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
      {open && (
        <nav className="mobile-nav" aria-label="Mobile">
          {nav.map(item => item.children ? (
            <details key={item.label}>
              <summary>{item.label} <ChevronDown aria-hidden="true" /></summary>
              <a href={item.href}>All {item.label.toLowerCase()}</a>
              {item.children.map(child => <a key={child.href} href={child.href}>{child.label}</a>)}
            </details>
          ) : <a key={item.label} href={item.href}>{item.label}</a>)}
          <a className="btn btn-solid" href={planHref()}>Plan My Journey</a>
        </nav>
      )}
    </header>
  );
}

function Newsletter() {
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    setBusy(true); setMessage("");
    try { await postForm("/api/subscribe", Object.fromEntries(new FormData(form).entries())); form.reset(); setMessage("Thank you, we received your request."); }
    catch (error) { setMessage(error instanceof Error ? error.message : "Please try again later."); }
    finally { setBusy(false); }
  };
  return (
    <form className="newsletter" onSubmit={submit}>
      <label htmlFor="newsletter-email">Newsletter</label>
      <div><input id="newsletter-email" name="email" type="email" required maxLength={254} autoComplete="email" placeholder="Your email address" /><button type="submit" disabled={busy}>Subscribe</button></div>
      <label className="consent"><input type="checkbox" name="consent" required /><span>I agree to receive emails and have read the <a href="/privacy">privacy policy</a>.</span></label>
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="trap" />
      <p role="status">{message}</p>
    </form>
  );
}

const Slots = ({ label, values }: { label: string; values: string[] }) => (
  <div className="slots"><h3>{label}</h3><ul>{(values.length ? values : ["To be confirmed", "To be confirmed", "To be confirmed"]).map((value, i) => <li key={i} className={values.length ? "" : "is-empty"}>{value}</li>)}</ul></div>
);

function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-top">
        <div><Brand /></div>
        <nav aria-label="Destinations, excursions and safaris">
          <h3>Explore</h3>
          {destinations.slice(0, 3).map(d => <a key={d.slug} href={`/destinations/${d.slug}`}>{d.name}</a>)}
          {excursions.slice(0, 2).map(e => <a key={e.slug} href={`/day-excursions/${e.slug}`}>{e.title}</a>)}
          {safaris.map(s => <a key={s.slug} href={`/safaris/${s.slug}`}>{s.title}</a>)}
        </nav>
        <nav aria-label="Information">
          <h3>Information</h3>
          <a href="/faqs">FAQs</a><a href="/cancellation-policy">Cancellation Policy</a><a href="/terms">Terms</a><a href="/privacy">Privacy</a><a href="/photo-credits">Photo credits</a>
        </nav>
        <div>
          <h3>Contact</h3>
          <a href={`mailto:${company.email}`}>{company.email}</a>
          <span>{company.phone || "Phone to be confirmed"}</span>
          {company.whatsapp ? <a href={`https://wa.me/${company.whatsapp}`} target="_blank" rel="noopener noreferrer">WhatsApp</a> : <span>WhatsApp to be confirmed</span>}
          {company.socials.length ? company.socials.map(s => <a key={s.url} href={s.url} target="_blank" rel="noopener noreferrer">{s.label}</a>) : <span>Social media to be confirmed</span>}
          <span>{company.address}</span>
        </div>
      </div>
      <div className="wrap footer-strip">
        <Slots label="Payment methods" values={company.paymentMethods} />
        <Slots label="Licences & associations" values={company.licences} />
        <Newsletter />
      </div>
      <p className="wrap footer-legal">© {new Date().getFullYear()} {company.name}</p>
    </footer>
  );
}

export default function Layout({ path, children }: { path: string; children: React.ReactNode }) {
  useMotion(path);
  useEffect(() => { const route = routes.find(r => r.path === path); document.title = fullTitle(route?.title ?? "Page not found"); }, [path]);
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Header path={path} />
      <main id="main">{children}</main>
      <Footer />
      <CookieNotice />
    </>
  );
}
