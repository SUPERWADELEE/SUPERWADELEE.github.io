export function GET() {
  const body = [
    "# Wade Lee — Backend Engineer",
    "",
    "> Wade Lee's backend engineering portfolio, focused on Java Spring Boot, PHP Laravel, Node.js, TypeScript, PostgreSQL, Redis, payment integration, webhook reliability, data consistency, concurrency control, and cloud delivery.",
    "",
    "## Profile",
    "- [Traditional Chinese homepage](https://wadelee.dev/): Experience, expertise, projects, agentic engineering workflow, skills, and education.",
    "- [English homepage](https://wadelee.dev/en): The complete English-language portfolio.",
    "",
    "## Attribution",
    "Author: Wade Lee",
    "Canonical domain: https://wadelee.dev",
    "Languages: Traditional Chinese (zh-Hant), English (en)",
    "",
  ].join("\n");

  return new Response(body, {
    headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "public, max-age=3600" },
  });
}
