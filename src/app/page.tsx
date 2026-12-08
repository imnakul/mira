import type { ReactNode } from "react";
import { href, ITEMS } from "@/library/catalog";
import { Index } from "@/library/Index";
import { JsonLd } from "@/library/JsonLd";
import { REPO_URL, SITE, SITE_URL } from "@/library/site";

export default function HomePage(): ReactNode {
  return (
    <>
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "WebSite",
            name: SITE.name,
            url: SITE_URL,
            description: SITE.description,
            author: { "@type": "Person", name: SITE.author.name, url: SITE.author.url, sameAs: [SITE.author.github] },
          },
          {
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            name: SITE.title,
            url: SITE_URL,
            isBasedOn: REPO_URL,
            mainEntity: {
              "@type": "ItemList",
              numberOfItems: ITEMS.filter((x) => !x.off).length,
              itemListElement: ITEMS.filter((x) => !x.off).map((x, i) => ({
                "@type": "ListItem",
                position: i + 1,
                name: x.name,
                url: `${SITE_URL}${href(x)}`,
              })),
            },
          },
        ]}
      />
      <Index />
    </>
  );
}
