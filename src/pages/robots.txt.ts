import type { APIRoute } from "astro";
import { site } from "../data/site";
// Accesso aperto anche ai crawler dei motori generativi (GEO)
export const GET: APIRoute = () =>
  new Response(
    `User-agent: *
Allow: /
Disallow: /grazie/
Disallow: /admin/

User-agent: GPTBot
Allow: /

User-agent: OAI-SearchBot
Allow: /

User-agent: ChatGPT-User
Allow: /

User-agent: ClaudeBot
Allow: /

User-agent: Claude-SearchBot
Allow: /

User-agent: Claude-User
Allow: /

User-agent: PerplexityBot
Allow: /

User-agent: Perplexity-User
Allow: /

User-agent: Google-Extended
Allow: /

User-agent: Applebot-Extended
Allow: /

Sitemap: ${site.url}/sitemap-index.xml
Sitemap: ${site.url}/sitemap-images.xml
`,
    { headers: { "Content-Type": "text/plain; charset=utf-8" } },
  );
