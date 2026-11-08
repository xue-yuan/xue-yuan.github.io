# xueyuan.dev

Personal site of Ares — software engineer & DJ. Built with [Astro](https://astro.build), deployed to GitHub Pages.

## Develop

```sh
pnpm install
pnpm dev       # http://localhost:4321
pnpm build     # static output in dist/
pnpm preview
```

## Editing content

All copy lives in [`src/data/site.ts`](src/data/site.ts): profile, links, projects, mixes, writing.
The first entry in `mixes` is the one loaded onto the turntable.

Static files (CV, favicon, OG image, CNAME) are in `public/`.

## Motion

Scroll animations use GSAP (ScrollTrigger + SplitText) in [`src/scripts/motion.ts`](src/scripts/motion.ts),
hooked up through `data-*` attributes in the markup. Visitors with "reduce motion" turned on get a static page.
