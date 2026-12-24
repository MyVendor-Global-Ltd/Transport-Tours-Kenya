import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import React from "react";
import { renderToString } from "react-dom/server";
import { createServer } from "vite";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const output = path.join(root, "dist/public");
const origin = (process.env.SITE_URL || "https://transport-tours-kenya.vercel.app").replace(/\/$/, "");
// The preview stays out of search engines until the client approves the copy.
const indexable = process.env.SITE_INDEXABLE === "true";
const escape = value => String(value).replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");

const server = await createServer({ configFile: path.join(root, "vite.config.ts"), mode: "production", server: { middlewareMode: true }, appType: "custom" });
try {
  const { default: App } = await server.ssrLoadModule("/src/App.tsx");
  const { routes, fullTitle } = await server.ssrLoadModule("/src/content/routes.ts");
  const template = await fs.readFile(path.join(output, "index.html"), "utf8");

  const render = async (route, file, robots) => {
    const url = `${origin}${route.path === "/" ? "/" : route.path}`;
    const graph = [{ "@type": "TravelAgency", "@id": `${origin}/#organization`, name: "Transport & Tours Kenya", url: `${origin}/` }];
    if (route.path !== "/") graph.push({ "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: `${origin}/` }, { "@type": "ListItem", position: 2, name: route.title, item: url }] });
    const tags = [
      // Descriptions are written by hand in client/src/content/routes.ts; none is emitted while empty.
      ...(route.description ? [`<meta name="description" content="${escape(route.description)}">`, `<meta property="og:description" content="${escape(route.description)}">`] : []),
      `<meta name="robots" content="${robots}">`,
      `<link rel="canonical" href="${url}">`,
      '<meta property="og:type" content="website">',
      '<meta property="og:site_name" content="Transport &amp; Tours Kenya">',
      `<meta property="og:title" content="${escape(fullTitle(route.title))}">`,
      `<meta property="og:url" content="${url}">`,
      `<meta property="og:image" content="${origin}/images/kenya/hero.webp">`,
      '<meta name="twitter:card" content="summary_large_image">',
      `<script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replaceAll("<", "\\u003c")}</script>`,
    ].join("\n    ");
    const html = template
      .replace(/<title>[\s\S]*?<\/title>/i, () => `<title>${escape(fullTitle(route.title))}</title>`)
      .replace('<div id="root"></div>', () => `<div id="root">${renderToString(React.createElement(App, { initialPath: route.path }))}</div>`)
      .replace("</head>", () => `    ${tags}\n  </head>`);
    await fs.mkdir(path.dirname(path.join(output, file)), { recursive: true });
    await fs.writeFile(path.join(output, file), html);
  };

  const hidden = route => route.path.startsWith("/blog/");
  for (const route of routes) {
    await render(route, route.path === "/" ? "index.html" : `${route.path.slice(1)}/index.html`, indexable && !hidden(route) ? "index,follow,max-image-preview:large" : "noindex,follow");
  }
  await render({ path: "/404", title: "Page not found", description: "" }, "404.html", "noindex,follow");
  const listed = routes.filter(route => !hidden(route));
  await fs.writeFile(path.join(output, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${listed.map(route => `  <url><loc>${origin}${route.path}</loc></url>`).join("\n")}\n</urlset>\n`);
  await fs.writeFile(path.join(output, "robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${origin}/sitemap.xml\n`);
  console.log(`Prerendered ${routes.length} pages (indexable: ${indexable})`);
} finally {
  await server.close();
}
