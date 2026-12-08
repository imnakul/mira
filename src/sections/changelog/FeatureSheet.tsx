"use client";

import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import { createContext, type CSSProperties, type ReactNode, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { type ChangelogFeature, familyOf, shortDate, weekday } from "@/data/changelog";
import { ChevronRight, cn, FeatureTag, X } from "@/ui";
import { DURATION, EASE, SPRING } from "@/ui/motion";

interface SheetApi {
  open: (feature: ChangelogFeature) => void;
  openId: string | null;
}

const SheetContext = createContext<SheetApi>({ open: () => undefined, openId: null });

export const useFeatureSheet = (): SheetApi => useContext(SheetContext);

const tintVar = (f: ChangelogFeature): CSSProperties => ({ "--tint": `var(--color-tint-${familyOf(f.area).tint})` }) as CSSProperties;

/** The area label in its family colour. */
export function AreaTag({ feature, className }: { feature: ChangelogFeature; className?: string }): ReactNode {
  return (
    <FeatureTag tint={familyOf(feature.area).tint} className={cn("text-ui", className)}>
      {feature.area}
    </FeatureTag>
  );
}

/**
 * One feature: the area, the title and its first sentence. Clicking grows the card into the
 * full description (a shared element: the same card travels and grows, transform only).
 */
export function FeatureCard({ feature, className, size = "md" }: { feature: ChangelogFeature; className?: string; size?: "sm" | "md" | "lg" }): ReactNode {
  const { open, openId } = useFeatureSheet();
  const more = Boolean(feature.body);
  return (
    <m.button
      type="button"
      layoutId={`log-${feature.id}`}
      onClick={() => open(feature)}
      style={tintVar(feature)}
      aria-haspopup="dialog"
      className={cn(
        "hari-log-card hari-press group flex w-full flex-col items-start text-left",
        size === "lg" ? "gap-5 p-7 md:p-12" : size === "md" ? "gap-3 p-5 md:p-6" : "gap-2.5 p-4",
        openId === feature.id && "invisible",
        className,
      )}
    >
      <AreaTag feature={feature} />
      <span
        className={cn(
          "font-display font-semibold text-ink text-balance",
          size === "lg" ? "text-section" : size === "md" ? "text-lead leading-snug" : "text-body leading-snug",
        )}
      >
        {feature.title}
      </span>
      {feature.summary ? (
        <span className={cn("text-ink-2", size === "lg" ? "text-lead" : size === "md" ? "line-clamp-3 text-small" : "line-clamp-2 text-ui")}>{feature.summary}</span>
      ) : null}
      {more ? (
        <span className="mt-auto inline-flex items-center gap-1 text-ui text-ink-3 transition-colors group-hover:text-ink">
          Read more <ChevronRight className="size-3.5" />
        </span>
      ) : null}
    </m.button>
  );
}

/**
 * One feature as a timeline row: a colour dot with the area, the title and its first sentence.
 * Clicking grows the row into the sheet (the same shared element transition as the card).
 */
/** One quiet timeline row. `meta` replaces the area line (the Features view shows the date there). */
export function LogEntry({ feature, meta }: { feature: ChangelogFeature; meta?: ReactNode }): ReactNode {
  const { open, openId } = useFeatureSheet();
  return (
    <m.button
      type="button"
      layoutId={`log-${feature.id}`}
      onClick={() => open(feature)}
      style={tintVar(feature)}
      aria-haspopup="dialog"
      className={cn("hari-log-row hari-press group flex w-full flex-col items-start gap-1 px-4 py-3 text-left", openId === feature.id && "invisible")}
    >
      <span className="flex items-center gap-2 text-ui text-ink-3">
        <span aria-hidden className="hari-log-dot" />
        {meta ?? feature.area}
      </span>
      <span className="text-body font-medium text-ink text-pretty">{feature.title}</span>
      {feature.summary ? <span className="line-clamp-2 text-small text-ink-2">{feature.summary}</span> : null}
    </m.button>
  );
}

function Sheet({ feature, onClose }: { feature: ChangelogFeature; onClose: () => void }): ReactNode {
  const closeRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    closeRef.current?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent): void => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);
  return (
    <div className="fixed inset-0 z-[70] grid place-items-center p-4" onClick={onClose}>
      <m.div
        aria-hidden
        className="hari-log-scrim absolute inset-0"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: DURATION.base, ease: EASE.out }}
      />
      <m.div
        role="dialog"
        aria-modal="true"
        aria-labelledby={`log-title-${feature.id}`}
        layoutId={`log-${feature.id}`}
        transition={SPRING.soft}
        style={tintVar(feature)}
        onClick={(e) => e.stopPropagation()}
        className="hari-log-card hari-log-open relative flex max-h-[84svh] w-full max-w-xl flex-col gap-4 overflow-y-auto p-6 shadow-float md:p-8"
      >
        <div className="flex items-center justify-between gap-3">
          <AreaTag feature={feature} />
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="hari-press -mr-2 inline-flex size-9 items-center justify-center rounded-full text-ink-2 hover:text-ink"
          >
            <X className="size-4" />
          </button>
        </div>
        <h2 id={`log-title-${feature.id}`} className="font-display text-heading font-semibold text-ink text-balance">
          {feature.title}
        </h2>
        <m.div
          initial={{ opacity: 0, transform: "translateY(6px)" }}
          animate={{ opacity: 1, transform: "translateY(0px)" }}
          transition={{ duration: DURATION.slow, ease: EASE.out, delay: 0.12 }}
          className="flex flex-col gap-4"
        >
          <p className="text-body text-ink-2">{feature.body ?? feature.summary}</p>
          <p className="text-ui text-ink-3">
            {weekday(feature.date)}, {shortDate(feature.date)}
          </p>
        </m.div>
      </m.div>
    </div>
  );
}

/** Holds the open card. Esc, the close button or a click outside closes it; focus goes back to the card. */
export function FeatureSheetProvider({ children }: { children: ReactNode }): ReactNode {
  const [feature, setFeature] = useState<ChangelogFeature | null>(null);
  const returnTo = useRef<HTMLElement | null>(null);
  const open = useCallback((f: ChangelogFeature) => {
    returnTo.current = document.activeElement as HTMLElement | null;
    setFeature(f);
  }, []);
  const close = useCallback(() => {
    setFeature(null);
    requestAnimationFrame(() => returnTo.current?.focus({ preventScroll: true }));
  }, []);
  const api = useMemo(() => ({ open, openId: feature?.id ?? null }), [open, feature]);
  return (
    <SheetContext.Provider value={api}>
      {children}
      <AnimatePresence>{feature ? <Sheet key={feature.id} feature={feature} onClose={close} /> : null}</AnimatePresence>
    </SheetContext.Provider>
  );
}
