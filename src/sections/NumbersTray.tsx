import type { ReactNode } from "react";
import { STATS } from "@/data/landing";
import { Section } from "@/ui";

/** Real numbers in the dark tray (bento=tray). Each one matches the repo. */
export function NumbersTray(): ReactNode {
  return (
    <Section id="numbers" ariaLabel="Hari in numbers" className="!pb-0">
      <ul className="hari-tray grid grid-cols-2 gap-3 p-3 md:grid-cols-4 md:gap-4 md:p-4">
        {STATS.map((s) => (
          <li key={s.id} className="hari-tray-tile flex min-h-40 flex-col justify-between rounded-tile p-5 md:min-h-48 md:p-6">
            <span className="font-display text-[clamp(2.5rem,5vw,4rem)] font-semibold leading-none tracking-[-0.04em] text-stage-ink">{s.value}</span>
            <span className="text-small text-stage-ink-2">{s.label}</span>
          </li>
        ))}
      </ul>
    </Section>
  );
}
