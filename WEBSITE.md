# Nava Tattva website

## Development

Run `npm run dev -- --background` for the local preview. Manage it with `npm exec astro dev status`, `npm exec astro dev logs`, and `npm exec astro dev stop`. Build the static site with `npm run build`.

The homepage and four service pages are pre-rendered HTML. Fonts are bundled locally. Service content lives in `src/data/agency.ts`; the six approved client names and sectors live in `src/data/clients.ts`. Concept illustrations are labeled as concepts, not client case studies.

## Brand and motion

Orange (#ff4d00) is the primary accent. The supplied logo is recreated in `public/nava-symbol.svg` and used in the header, hero, footer, favicon, and social image.

The 3.7-second GSAP entrance expands an orange circle across the screen and contracts it into the hero logo. It plays on normal homepage loads and reloads, including #top and #main. Section deep links and browser history restoration retain their position.

A small orange dot follows a straight vertical axis at the right edge while scrolling and settles into the footer logo. Service and client reveals are restrained. All motion respects reduced-motion preferences; scrolling remains native. Supporting text is 14–18px, with decorative microcopy removed.

## Publishing

The canonical origin defaults to https://navatattva.com. Set SITE_URL to the actual production origin before building if different. This drives canonical URLs, structured data, social image URLs, robots.txt, and the generated sitemap. Deploy the dist directory to a static host.

Contact links open email to navatattya@gmail.com. There is no contact-form backend.

After deployment, verify domain ownership in Google Search Console and submit /sitemap-index.xml. Configure HTTPS and redirects from alternate hostnames to the canonical domain.

## Verification

The production build passes. All five pages have one H1, titles, descriptions, canonical URLs, and server-rendered content. Internal page links and anchor destinations were checked. Desktop and mobile layouts, mobile navigation, FAQ expansion, email links, entrance visibility, and footer-circle alignment were checked in the browser.
