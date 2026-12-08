/**
 * Facts and research behind a component, each with a link to the source.
 * Only add a fact you can link to a study, a standard or a respected guideline (NN/g,
 * W3C, Baymard, Apple/Material). No link, no entry. Rules: AddingComponents.md section 3.
 */
export interface Finding {
  /** The fact in one or two plain sentences, and what it means for this component. */
  text: string;
  /** Who said it and where: shown as the link text. */
  title: string;
  url: string;
}

const PAUSE: Finding = {
  text: "Anything that moves on its own for more than five seconds needs a way to pause or stop it, so people can read and focus.",
  title: "W3C WCAG 2.2: Pause, Stop, Hide (2.2.2)",
  url: "https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html",
};
const SCROLL_MOTION: Finding = {
  text: "Motion that follows scrolling can make some people dizzy or sick. Show a still version when the system asks for reduced motion.",
  title: "W3C WCAG 2.2: Animation from Interactions (2.3.3)",
  url: "https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html",
};
const CONTRAST: Finding = {
  text: "Body text needs a contrast of at least 4.5 to 1 against what is behind it (3 to 1 for large text).",
  title: "W3C WCAG 2.2: Contrast (Minimum) (1.4.3)",
  url: "https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html",
};
const ACCORDION: Finding = {
  text: "Accordions work when people need only a few of the sections: they shorten the page and let people jump to what they need. They hurt when people need most of the content.",
  title: "Nielsen Norman Group: Accordions on Desktop",
  url: "https://www.nngroup.com/articles/accordions-on-desktop/",
};
const TABS: Finding = {
  text: "Tabs suit content where people need one view at a time and don't need to compare views side by side. The selected tab must stand out clearly.",
  title: "Nielsen Norman Group: Tabs, Used Right",
  url: "https://www.nngroup.com/articles/tabs-used-right/",
};
const FOLD: Finding = {
  text: "About 57% of page-viewing time is spent on the first screen and 74% on the first two, so a live demo there is seen far more than one further down.",
  title: "Nielsen Norman Group: Scrolling and Attention",
  url: "https://www.nngroup.com/articles/scrolling-and-attention/",
};
const CAROUSEL: Finding = {
  text: "Items after the first in a carousel are seen far less. Put the most important one first and make it obvious that more follow.",
  title: "Nielsen Norman Group: Designing Effective Carousels",
  url: "https://www.nngroup.com/articles/designing-effective-carousels/",
};

/** Keyed by entry id. Most components have none, and that's fine. */
export const RESEARCH: Record<string, Finding[]> = {
  "premium-text": [CONTRAST],
  "readable-scrim": [CONTRAST],
  "premium-faq": [ACCORDION],
  "layout-faq": [ACCORDION],
  "premium-tabs": [TABS],
  "layout-tabs": [TABS],
  "strip-picker": [TABS],
  "hero-compare": [TABS, PAUSE],
  "hero-tour": [FOLD, PAUSE],
  "hero-harness": [FOLD],
  "layout-overview": [PAUSE],
  "layout-list-preview": [PAUSE],
  "layout-marquee": [PAUSE],
  "changelog-stories": [PAUSE],
  "hero-layers": [SCROLL_MOTION],
  "hero-props": [SCROLL_MOTION],
  "look-dock": [SCROLL_MOTION],
  "phone-section": [CAROUSEL],
};
