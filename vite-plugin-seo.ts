import type { Plugin } from "vite";
import { notFoundTitle, pageMeta, personJsonLd, siteUrl } from "./client/src/constants/seo";

const MARKER = "<!--seo-->";

const escapeHtml = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");

function headTags(route: string) {
  const title = escapeHtml(pageMeta[route].title);
  const description = escapeHtml(pageMeta[route].description);
  const url = siteUrl + route;
  const tags = [
    `<title>${title}</title>`,
    `<meta name="description" content="${description}" />`,
    `<link rel="canonical" href="${url}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${description}" />`,
    `<meta property="og:image" content="${siteUrl}/og.png" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="Hiten Gupta, software engineer in Adelaide" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
  ];
  if (route === "/") {
    const json = JSON.stringify(personJsonLd).replace(/</g, "\\u003c");
    tags.push(`<script type="application/ld+json">${json}</script>`);
  }
  return tags.join("\n    ");
}

// Link-preview crawlers don't run JavaScript, so each route needs its own HTML file with its own tags.
export function seoPages(): Plugin {
  return {
    name: "seo-pages",
    apply: "build",
    enforce: "post",
    generateBundle(_options, bundle) {
      const index = bundle["index.html"];
      if (index?.type !== "asset") return;
      const template = String(index.source);
      if (!template.includes(MARKER)) this.error(`client/index.html is missing ${MARKER}`);
      const render = (head: string) => template.replace(MARKER, () => head);

      const routes = Object.keys(pageMeta);
      index.source = render(headTags("/"));
      for (const route of routes.filter((r) => r !== "/")) {
        this.emitFile({ type: "asset", fileName: `${route.slice(1)}.html`, source: render(headTags(route)) });
      }
      this.emitFile({
        type: "asset",
        fileName: "404.html",
        source: render(`<title>${escapeHtml(notFoundTitle)}</title>\n    <meta name="robots" content="noindex" />`),
      });
      this.emitFile({
        type: "asset",
        fileName: "sitemap.xml",
        source: `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes.map((r) => `  <url><loc>${siteUrl}${r}</loc></url>`).join("\n")}
</urlset>
`,
      });
    },
  };
}
