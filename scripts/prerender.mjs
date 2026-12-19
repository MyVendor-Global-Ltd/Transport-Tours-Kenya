import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import React from "react";
import { renderToString } from "react-dom/server";
import { createServer } from "vite";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const output = path.join(root, "dist/public");
const origin = "https://transport-tours-kenya.vercel.app";
const faq = [
  { q: "What does Transport & Tours Kenya arrange?", a: "Transport & Tours Kenya offers airport transfers, private drivers, group and corporate transport, safari logistics, Nairobi day excursions, and custom journeys across Kenya." },
  { q: "Which day excursions are available from Nairobi?", a: "The listed excursions include Nairobi National Park, the Elephant Orphanage and Giraffe Centre, a half-day Nairobi city tour, Kiambethu Tea Farm, Gatura Gardens Purple Tea Farm, and Brown’s Food & Cheese Farm. Prices and inclusions are shown on the Day Excursions page." },
  { q: "What is included in the Maasai Mara Kichwa Tembo package?", a: "The sample package is listed as 3 nights and 4 days from USD 5,230 per person sharing, valid October–November. It lists accommodation, meals, park entry, safari activities, flights and transfers. Confirm the current travel year, availability, final price and exact inclusions before booking." },
  { q: "How do I compare Kenya tour and transport providers?", a: "Compare the actual operator, complete itinerary, vehicle and transfer arrangements, named inclusions and exclusions, current availability, payment terms, and cancellation policy. A marketplace listing is not necessarily the company operating the trip, so check who will provide the service." },
  { q: "How do I request a custom Kenya itinerary?", a: "Use Plan My Journey to share your trip type, destination, dates, traveller numbers and contact details. The team can then follow up about the requested transport or tour." },
];
const pages = [
  { path: "/", file: "index.html", title: "Kenya Tours & Private Transport | Transport & Tours Kenya", description: "Plan Kenya with private transport, airport transfers, Nairobi day excursions and Maasai Mara safari packages from Transport & Tours Kenya.", keywords: ["Kenya tours", "private transport Kenya", "Nairobi airport transfers", "Nairobi day excursions", "Maasai Mara safari", "Kenya safari tours"], image: "/images/safari-sunset.jpg", kind: "home" },
  { path: "/day-excursions", file: "day-excursions/index.html", title: "Nairobi Day Excursions | Transport & Tours Kenya", description: "Explore six Nairobi day trips: Nairobi National Park, elephant and giraffe experiences, city tours, tea farms and Brown’s cheese farm.", keywords: ["Nairobi day trips", "Nairobi excursions", "Nairobi National Park tour", "Giraffe Centre tour", "Kiambethu Tea Farm", "Gatura Gardens"], image: "/images/nairobi.jpg", kind: "excursions" },
  { path: "/signature-safaris", file: "signature-safaris/index.html", title: "Maasai Mara Safari Package | Transport & Tours Kenya", description: "Review the Maasai Mara Kichwa Tembo sample: 3 nights, 4 days, from USD 5,230 per person sharing. Confirm dates and availability.", keywords: ["Maasai Mara safari package", "Kichwa Tembo safari", "Kenya luxury safari", "4 day Maasai Mara safari", "Kenya safari tours"], image: "/images/safari-sunset.jpg", kind: "safari" },
  { path: "/kenya-travel-guide", file: "kenya-travel-guide/index.html", title: "Kenya Travel Planning Guide | Transport & Tours Kenya", description: "A practical Kenya travel guide for comparing transport and tours, planning day trips, checking safari inclusions and booking with confidence.", keywords: ["Kenya travel guide", "Kenya tour planning", "Kenya transport guide", "Nairobi travel tips", "Kenya safari planning", "Kenya day trips"], image: "/images/coast.jpg", kind: "guide" },
];
const htmlEscape = value => String(value).replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
const jsonSafe = value => JSON.stringify(value).replaceAll("<", "\\u003c");
function breadcrumb(path) {
  const crumbs = [{ name: "Home", item: `${origin}/` }];
  const labels = { "/day-excursions": "Day Excursions", "/signature-safaris": "Signature Safaris", "/kenya-travel-guide": "Kenya Travel Guide" };
  if (labels[path]) crumbs.push({ name: labels[path], item: `${origin}${path}` });
  return { "@type": "BreadcrumbList", itemListElement: crumbs.map((x, i) => ({ "@type": "ListItem", position: i + 1, name: x.name, item: x.item })) };
}
function schemas(page) {
  const graph = [];
  if (page.kind === "home") {
    graph.push({ "@type": "TravelAgency", "@id": `${origin}/#organization`, name: "Transport & Tours Kenya", url: `${origin}/`, email: "hello@transporttourskenya.com", image: `${origin}${page.image}`, description: "Private transport and tours in Kenya, including airport transfers, private drivers, safari logistics, group transport and day excursions.", address: { "@type": "PostalAddress", addressLocality: "Nairobi", addressCountry: "KE" }, areaServed: { "@type": "Country", name: "Kenya" }, hasOfferCatalog: { "@type": "OfferCatalog", name: "Kenya transport and tours", itemListElement: ["Airport transfers", "Private drivers", "Group and corporate transport", "Safari logistics", "Day excursions", "Custom journeys"].map(name => ({ "@type": "Offer", itemOffered: { "@type": "Service", name } })) } });
    graph.push({ "@type": "WebSite", "@id": `${origin}/#website`, name: "Transport & Tours Kenya", url: `${origin}/`, publisher: { "@id": `${origin}/#organization` } });
  }
  graph.push(breadcrumb(page.path));
  if (page.kind === "excursions") graph.push({ "@type": "ItemList", name: "Nairobi day excursions", numberOfItems: 6, itemListElement: ["Nairobi National Park", "Elephant Orphanage & Giraffe Centre", "Nairobi City Tour (Half Day)", "Kiambethu Tea Farm in Limuru", "Purple Tea Farm - Gatura Gardens", "Brown’s Food & Cheese Farm"].map((name, i) => ({ "@type": "ListItem", position: i + 1, name })) });
  if (page.kind === "safari") graph.push({ "@type": "Product", name: "Maasai Mara – Kichwa Tembo Safari", description: "A sample safari package of 3 nights and 4 days, from USD 5,230 per person sharing, with October–November validity. Confirm current availability, year, final price and inclusions before booking.", category: "Safari package", image: `${origin}${page.image}`, offers: { "@type": "Offer", price: "5230", priceCurrency: "USD", description: "Starting price per person sharing; October–November validity as stated in the supplied package brief. Contact the provider to confirm current availability and final terms." } });
  if (page.kind === "guide") graph.push({ "@type": "FAQPage", mainEntity: faq.map(item => ({ "@type": "Question", name: item.q, acceptedAnswer: { "@type": "Answer", text: item.a } })) });
  return { "@context": "https://schema.org", "@graph": graph };
}
function metadata(html, page) {
  html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${htmlEscape(page.title)}</title>`);
  html = html.replace(/<meta\s+(?:name|property)="(?:description|keywords|robots|theme-color|og:[^"]+|twitter:[^"]+)"[^>]*>/gi, "");
  html = html.replace(/<link\s+rel="canonical"[^>]*>/gi, "");
  const tags = [
    `<meta name="description" content="${htmlEscape(page.description)}">`,
    `<meta name="keywords" content="${htmlEscape(page.keywords.join(", "))}">`,
    '<meta name="robots" content="index,follow,max-image-preview:large">',
    '<meta name="theme-color" content="#111a17">',
    `<link rel="canonical" href="${origin}${page.path === "/" ? "/" : page.path}">`,
    '<link rel="alternate" type="text/plain" href="/llms.txt" title="LLM information">',
    '<meta property="og:type" content="website">',
    `<meta property="og:site_name" content="Transport &amp; Tours Kenya">`,
    `<meta property="og:title" content="${htmlEscape(page.title)}">`,
    `<meta property="og:description" content="${htmlEscape(page.description)}">`,
    `<meta property="og:url" content="${origin}${page.path === "/" ? "/" : page.path}">`,
    `<meta property="og:image" content="${origin}${page.image}">`,
    `<meta property="og:image:alt" content="${htmlEscape(page.title)}">`,
    '<meta name="twitter:card" content="summary_large_image">',
    `<meta name="twitter:title" content="${htmlEscape(page.title)}">`,
    `<meta name="twitter:description" content="${htmlEscape(page.description)}">`,
    `<meta name="twitter:image" content="${origin}${page.image}">`,
    `<script type="application/ld+json">${jsonSafe(schemas(page))}</script>`,
  ].join("\n    ");
  return html.replace("</head>", `    ${tags}\n  </head>`);
}

const server = await createServer({ configFile: path.join(root, "vite.config.ts"), mode: "production", server: { middlewareMode: true }, appType: "custom" });
try {
  const [{ default: App }] = await Promise.all([server.ssrLoadModule("/src/App.tsx")]);
  const template = await fs.readFile(path.join(output, "index.html"), "utf8");
  for (const page of pages) {
    const body = renderToString(React.createElement(App, { initialPath: page.path }));
    let base = template;
    base = base.replace('<div id="root"></div>', `<div id="root">${body}</div>`);
    const result = metadata(base, page);
    const destination = path.join(output, page.file);
    await fs.mkdir(path.dirname(destination), { recursive: true });
    await fs.writeFile(destination, result);
  }
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.map(page => `  <url><loc>${origin}${page.path === "/" ? "/" : page.path}</loc></url>`).join("\n")}\n</urlset>\n`;
  await fs.writeFile(path.join(output, "sitemap.xml"), sitemap);
  const styles = [...baseStyles(template)].join("\n");
  await fs.writeFile(path.join(output, "404.html"), `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,follow"><title>Page not found | Transport &amp; Tours Kenya</title>${styles}</head><body><main style="min-height:100vh;display:grid;place-items:center;background:#f1eee7;padding:2rem;font-family:Arial,sans-serif"><div><p>TRANSPORT &amp; TOURS KENYA / ERROR 404</p><h1>We couldn’t find that page.</h1><p>Try one of the guides below or return to the homepage.</p><p><a href="/">Home</a> · <a href="/day-excursions">Day excursions</a> · <a href="/signature-safaris">Signature safaris</a> · <a href="/kenya-travel-guide">Kenya travel guide</a></p></div></main></body></html>`);
} finally { await server.close(); }

function baseStyles(html) { return [...html.matchAll(/<link\b[^>]*rel="stylesheet"[^>]*>/gi)].map(match => match[0]); }
