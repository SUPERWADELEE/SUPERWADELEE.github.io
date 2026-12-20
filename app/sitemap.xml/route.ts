const baseUrl = "https://wadelee.dev";

export function GET() {
  const urls = [
    { path: "/", lastmod: "2026-09-02", priority: "1.0" },
    { path: "/en", lastmod: "2026-09-02", priority: "0.9" },
  ];

  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls
    .map(({ path, lastmod, priority }) => `  <url>\n    <loc>${baseUrl}${path}</loc>\n    <xhtml:link rel="alternate" hreflang="zh-TW" href="${baseUrl}/" />\n    <xhtml:link rel="alternate" hreflang="en" href="${baseUrl}/en" />\n    <xhtml:link rel="alternate" hreflang="x-default" href="${baseUrl}/" />\n    <lastmod>${lastmod}</lastmod>\n    <priority>${priority}</priority>\n  </url>`)
    .join("\n")}\n</urlset>\n`;

  return new Response(body, {
    headers: { "content-type": "application/xml; charset=utf-8", "cache-control": "public, max-age=3600" },
  });
}
