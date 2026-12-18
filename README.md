# Gurk Studio website

Landing page for Gurk Studio (web, data and app work for small businesses in the Clarence Valley).

Stack: Astro, React Three Fiber (three.js), GSAP ScrollTrigger, Tailwind CSS. Static output, meant for Cloudflare Pages.

```
npm install
npm run dev      # local preview at http://localhost:4321
npm run build    # static site in dist/
./tools/make-preview.sh   # copy of dist/ with relative paths, used for the claude.ai preview
```

How it works
- One fixed 3D scene (src/components/Scene.tsx) of 180 blocks. Each section sets `data-formation`, and the blocks rebuild into a new shape (src/components/formations.ts).
- All scroll motion is in src/scripts/motion.ts.
- Lite mode: no 3D and no scroll animation on slow devices, data saver, no WebGL, or reduced motion. Visitors can switch it in the footer.

Still to fill in
- Photo, email, phone, real project screenshots.
- Contact form is not connected (plan: a Cloudflare Worker).
