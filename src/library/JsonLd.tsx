import type { ReactNode } from "react";

/** Schema.org structured data for search engines, safe inside Server Components. */
export function JsonLd({ data }: { data: object }): ReactNode {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}
