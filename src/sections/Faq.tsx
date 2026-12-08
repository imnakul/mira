"use client";

import type { ReactNode } from "react";
import { LANDING_FAQS } from "@/data/landing";
import { Accordion, cn, INTRO_GAP, Section, SectionIntro } from "@/ui";
import { useVariant } from "./variants/useVariant";

/** Plain answers, one open at a time. */
export function Faq(): ReactNode {
  const heading = useVariant("heading");
  return (
    <Section id="faq" ariaLabel="Questions" className="hari-paper">
      <SectionIntro
        variant={heading}
        tag="FAQ"
        title="Questions."
        sub="Cost, platforms, privacy, and how the phone reaches your PC."
        line="Cost, platforms, privacy and your phone."
      />
      <Accordion
        className={cn("hari-faq mx-auto max-w-3xl", INTRO_GAP[heading])}
        items={LANDING_FAQS.map((f) => ({
          id: f.id,
          title: f.question,
          body: <p className="max-w-[60ch] pb-6 text-body text-ink-2">{f.answer}</p>,
        }))}
      />
    </Section>
  );
}
