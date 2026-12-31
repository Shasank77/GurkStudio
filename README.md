# Gurk Studio website

Landing page for Gurk Studio (web, data and app work for small businesses in the Clarence Valley).

Stack: Astro, React Three Fiber (three.js), GSAP ScrollTrigger, Tailwind CSS. Static output in dist/, served by a small Cloudflare Worker (worker/index.js) that also handles the contact form.

```
npm install
npm run dev      # local preview at http://localhost:4321
npm run build    # static site in dist/
./tools/make-preview.sh   # copy of dist/ with relative paths, used for the claude.ai preview
```

How it works
- One fixed 3D scene (src/components/Scene.tsx) of 180 blocks. Each section sets `data-formation`, and the blocks rebuild into a new shape (src/components/formations.ts).
- All scroll motion is in src/scripts/motion.ts.
- Lite mode: no 3D (it isn't even downloaded) and no scroll animation on slow devices, data saver, no WebGL, or reduced motion. The switch is on the right edge on computers and in the footer on phones.
- Contact details and links: src/data/site.ts. Service pages (/services/...) and business pages (/for/...): src/data/pages.ts. Packages, questions, reviews: top of src/pages/index.astro.
- Sample sites (/samples/cafe, /samples/tradie, /samples/hire) are made-up businesses. They are marked as samples, kept out of search and never send anything. Code: src/pages/samples/ and src/samples/.
- The sample dashboard (/demo/sales-dashboard/) uses made-up numbers.

Still to fill in
- Prices (`from` on each package), client reviews, screenshots of the apps.

Deploy (Cloudflare Workers Builds)
- Build command: `npm run build`. Deploy command: `npx wrangler deploy`.
- wrangler.jsonc serves dist/ and runs worker/index.js for /api/* and to redirect www.

Contact form setup (once)
1. Cloudflare dashboard > Email Service > Email Routing: turn it on for gurkstudio.com.au, and add and verify your Gmail as a destination address.
2. `CONTACT_TO` (gurkcollectibles@gmail.com) and `CONTACT_FROM` (website@gurkstudio.com.au) are set in wrangler.jsonc.
Until then the form answers "Sorry, that didn't send".
