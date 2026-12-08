import type { ReactNode } from "react";

interface JsonLdProps {
  data: Record<string, unknown>;
}

/**
 * Emits Schema.org JSON-LD structured data safely inside Server Components.
 */
export function JsonLd({ data }: JsonLdProps): ReactNode {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}

/** Home → page breadcrumb schema for the inner pages. */
export function breadcrumb(siteUrl: string, name: string, path: string): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
      { "@type": "ListItem", position: 2, name, item: `${siteUrl}${path}` },
    ],
  };
}
