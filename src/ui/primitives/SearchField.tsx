"use client";

import { Search, X } from "lucide-react";
import { type ReactNode, useId } from "react";
import { cn } from "../cn";

interface SearchFieldProps {
  value: string;
  onChange: (next: string) => void;
  placeholder?: string;
  /** Read out to screen readers ("Search the changelog"). */
  label: string;
  className?: string;
}

/**
 * A glass search box: a magnifier, the input, and a clear button once there is text.
 * Escape clears it. Filtering is the caller's job; this only holds the text.
 */
export function SearchField({ value, onChange, placeholder = "Search", label, className }: SearchFieldProps): ReactNode {
  const id = useId();
  return (
    <div
      className={cn(
        "hari-liquid flex h-10 items-center gap-2 rounded-chip px-3 text-ink-3 focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-peacock",
        className,
      )}
    >
      <Search aria-hidden className="size-4 shrink-0" />
      <label htmlFor={id} className="sr-only">
        {label}
      </label>
      <input
        id={id}
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Escape" && value) {
            e.preventDefault();
            onChange("");
          }
        }}
        placeholder={placeholder}
        autoComplete="off"
        spellCheck={false}
        className="hari-search-input min-w-0 flex-1 bg-transparent text-small text-ink outline-none placeholder:text-ink-3"
      />
      {value ? (
        <button type="button" onClick={() => onChange("")} aria-label="Clear search" className="hari-press -mr-1 inline-flex size-6 items-center justify-center rounded-key text-ink-3 hover:text-ink">
          <X className="size-3.5" />
        </button>
      ) : null}
    </div>
  );
}
