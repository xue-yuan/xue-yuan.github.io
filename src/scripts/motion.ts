/**
 * Scroll motion — deliberately restrained:
 *   - hero: headline lines rise in on load; the whole hero drifts and fades as you scroll away
 *   - section titles: lines rise in when they reach the viewport
 *   - lists: rows fade up one by one while their hairline draws left → right
 *   - parallax in every section: on desktop the title column (title + number) scrolls slower
 *     than the content beside it, and the chapter number drifts a little further on its own
 *   - turntable: the record turns with the scroll, like a scratch
 *
 * Hooks are data attributes in the markup. Their hidden starting states live in global.css
 * under `html.js-anim`, which is only set when the visitor hasn't asked for reduced motion.
 */
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(ScrollTrigger, SplitText);

const root = document.documentElement;
// Tells the inline fallback in Base.astro that we're in charge of revealing content.
root.dataset.motion = "on";

// Browsers that can tie an animation to the scroll position themselves run the hero scroll-out
// and the numeral drift in CSS (index.astro, Section.astro). That keeps them in step with touch
// scrolling; JS-driven parallax lands a frame late on phones and visibly shakes.
const cssScroll = CSS.supports("animation-timeline: view()");

const EASE = "expo.out";
const $ = <T extends Element = HTMLElement>(sel: string, scope: ParentNode = document) =>
  gsap.utils.toArray<T>(scope.querySelectorAll(sel));

const mm = gsap.matchMedia();

mm.add(
  {
    motion: "(prefers-reduced-motion: no-preference)",
    reduce: "(prefers-reduced-motion: reduce)",
  },
  (ctx) => {
    if (ctx.conditions?.reduce) {
      root.classList.remove("js-anim");
      return;
    }

    heroIntro();
    if (!cssScroll) heroScrollOut();
    sectionTitles();
    fades();
    rows();
    hairlines();
    recordScratch();
  },
);

// Section parallax depends on the layout: side-by-side columns on desktop, stacked on phones.
mm.add(
  {
    desktop: "(prefers-reduced-motion: no-preference) and (min-width: 52rem)",
    mobile: "(prefers-reduced-motion: no-preference) and (max-width: 51.99rem)",
  },
  (ctx) => {
    const desktop = Boolean(ctx.conditions?.desktop);
    if (desktop) sectionHeads();
    // On phones the number sits beside the title, right above the content — keep it subtle.
    // (Same values as --drift in Section.astro.)
    if (!cssScroll) numerals(desktop ? 50 : 25);
  },
);

// Fonts change line breaks and section heights; re-measure once they're in.
document.fonts.ready.then(() => ScrollTrigger.refresh());

/* ------------------------------------------------------------------ */

function heroIntro() {
  gsap
    .timeline({ defaults: { ease: EASE, duration: 1.2 } })
    .fromTo("[data-hero-fade]", { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, stagger: 0.2 }, 0)
    .fromTo(
      "[data-hero-side]",
      { autoAlpha: 0, y: 16, "--line": 0 },
      { autoAlpha: 1, y: 0, "--line": 1, duration: 1.4, stagger: 0.12 },
      0.4,
    );
}

function heroScrollOut() {
  const hero = document.querySelector("[data-hero]");
  if (!hero) return;

  // Content moves slower than the page and fades as the hero scrolls off.
  gsap.to(hero, {
    y: () => window.innerHeight * 0.22,
    opacity: 0,
    ease: "none",
    scrollTrigger: {
      trigger: hero.closest("section"),
      start: "top top",
      end: "bottom top",
      scrub: true,
      invalidateOnRefresh: true,
    },
  });
}

function sectionTitles() {
  for (const title of $("[data-split]")) {
    SplitText.create(title, {
      type: "lines",
      autoSplit: true,
      onSplit(self) {
        gsap.set(title, { autoAlpha: 1 });
        return gsap.fromTo(
          self.lines,
          { autoAlpha: 0, yPercent: 70 },
          {
            autoAlpha: 1,
            yPercent: 0,
            duration: 1.2,
            ease: EASE,
            stagger: 0.08,
            scrollTrigger: { trigger: title, start: "top 85%", once: true },
          },
        );
      },
    });
  }
}

function fades() {
  for (const el of $("[data-fade]")) {
    gsap.fromTo(
      el,
      { autoAlpha: 0, y: 32 },
      {
        autoAlpha: 1,
        y: 0,
        duration: 1.2,
        ease: EASE,
        scrollTrigger: { trigger: el, start: "top 88%", once: true },
      },
    );
  }
}

function rows() {
  const items = $("[data-row]");
  if (!items.length) return;

  gsap.set(items, { autoAlpha: 0, y: 24, "--line": 0 });
  ScrollTrigger.batch(items, {
    start: "top 92%",
    once: true,
    onEnter: (batch) =>
      gsap.to(batch, {
        autoAlpha: 1,
        y: 0,
        "--line": 1,
        duration: 1.1,
        ease: EASE,
        stagger: 0.07,
        overwrite: true,
      }),
  });
}

function hairlines() {
  for (const el of $("[data-hairline]")) {
    gsap.fromTo(
      el,
      { "--line": 0 },
      {
        "--line": 1,
        duration: 1.4,
        ease: "expo.inOut",
        scrollTrigger: { trigger: el, start: "bottom 95%", once: true },
      },
    );
  }
}

/** Desktop: the title column trails the content, so the two layers move at different speeds. */
function sectionHeads() {
  const LAG = 0.15; // the column falls behind by 15% of the distance scrolled
  // Starts when the section's top reaches 80% of the viewport — a point every section can reach,
  // including the last one, whose top never gets near the top of the screen.
  const START = 0.8;

  for (const head of $("[data-section-head]")) {
    const section = head.closest("section")!;
    const column = head.parentElement!; // the section's grid: it bounds how far the head can travel
    let room = 0;

    gsap.to(head, {
      // Every section moves at exactly LAG × distance scrolled; the modifier only stops the
      // column at the bottom of the content beside it (clamping the end value instead would
      // slow short sections down).
      y: () => {
        room = Math.max(0, column.offsetHeight - head.offsetHeight);
        return LAG * (section.offsetHeight + window.innerHeight * START);
      },
      modifiers: { y: (y: string) => `${Math.min(room, parseFloat(y))}px` },
      ease: "none",
      scrollTrigger: {
        trigger: section,
        start: `top ${START * 100}%`,
        end: "bottom top",
        scrub: true,
        invalidateOnRefresh: true,
      },
    });
  }
}

function numerals(drift: number) {
  // Only drifts downward (lags behind the scroll), so it never rides up into its title.
  // Runs over a fixed 200vh, not the section's height, so filtering projects doesn't make it jump
  // (same range as in Section.astro).
  for (const el of $("[data-numeral]")) {
    gsap.fromTo(
      el,
      { yPercent: 0 },
      {
        yPercent: drift,
        ease: "none",
        scrollTrigger: {
          trigger: el.closest("section"),
          start: "top bottom",
          end: () => `+=${window.innerHeight * 2}`,
          scrub: true,
          invalidateOnRefresh: true,
        },
      },
    );
  }
}

function recordScratch() {
  const record = document.querySelector("[data-record-scroll]");
  if (!record) return;

  // Scrolling down turns the record forward, scrolling up turns it back.
  // Stacks with the playback spin, which runs on an inner group.
  gsap.to(record, {
    rotation: 540,
    svgOrigin: "132 132",
    ease: "none",
    scrollTrigger: {
      trigger: record.closest("section"),
      start: "top bottom",
      end: "bottom top",
      scrub: 0.6,
    },
  });
}
