# concensur.dk

Portfolio for Concensur (Jonathan Clausen). Statisk site bygget med [Astro](https://astro.build) og hostet på Cloudflare Workers (statiske filer).

## Kom i gang

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # bygger til dist/
npm run check      # typetjek
npm run check:urls # tjekker at alle gamle WordPress-URL'er svarer (kør mod `npm run preview` eller en URL)
```

## Struktur

| Sti | Indhold |
| --- | --- |
| `src/data/i18n.ts` | Alle tekster på forsiden (dansk og engelsk), cases og karriere |
| `src/data/companies.ts` | Virksomheder i "Har arbejdet med" |
| `public/_redirects` | 301-redirects fra gamle WordPress-stier |
| `src/lib/schema.ts` | JSON-LD (Person, ProfessionalService, BlogPosting, CreativeWork, BreadcrumbList) |

Gamle WordPress-URL'er (blog, cases, feeds) sendes videre med 301 via `public/_redirects`.

## Udgivelse

`npm run deploy` bygger og udgiver med Wrangler. Med Cloudflare Workers Builds koblet til repoet udgives `master` automatisk, og pull requests får et preview-link.
