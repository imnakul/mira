import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { type ReactNode, Suspense } from "react";
import { BY_SLUG, describe, href, ITEMS } from "@/library/catalog";
import { ComponentPage } from "@/library/ComponentPage";
import { JsonLd } from "@/library/JsonLd";
import { REPO_URL, SITE, SITE_URL } from "@/library/site";
import { getLatestRelease } from "@/lib/releases";

interface Props {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams(): { slug: string }[] {
  return ITEMS.map((x) => ({ slug: x.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const x = BY_SLUG.get((await params).slug);
  if (!x) return {};
  const description = describe(x);
  return {
    title: `${x.name} (${x.aka})`,
    description,
    keywords: [x.name, x.aka, x.groupTitle, ...x.tags, "React component", "Tailwind CSS", "Mira"],
    alternates: { canonical: href(x) },
    openGraph: { type: "article", url: href(x), title: `${x.name} | ${SITE.name}`, description, siteName: SITE.name },
    twitter: { card: "summary_large_image", title: `${x.name} | ${SITE.name}`, description },
    // Retired pieces wait for review: reachable, not offered to search engines.
    robots: x.off ? { index: false, follow: true } : undefined,
  };
}

/**
 * The frame renders at once; the part that needs the slug (and the cached Hari release)
 * streams in behind a Skeleton, so moving between pages never waits on data.
 */
export default function Page({ params }: Props): ReactNode {
  return (
    <main className="pb-40">
      <Suspense fallback={<PageSkeleton />}>
        <Body params={params} />
      </Suspense>
    </main>
  );
}

function PageSkeleton(): ReactNode {
  return (
    <div aria-hidden className="mx-auto max-w-[88rem] motion-safe:animate-pulse px-4 pt-10 sm:px-8 sm:pt-14">
      <div className="mb-6 h-4 w-40 rounded-chip bg-ink/6" />
      <div className="h-8 w-72 rounded-chip bg-ink/6" />
      <div className="mt-3 h-4 w-96 max-w-full rounded-chip bg-ink/5" />
      <div className="mt-8 aspect-video w-full rounded-tile bg-ink/4" />
    </div>
  );
}

async function Body({ params }: Props): Promise<ReactNode> {
  const x = BY_SLUG.get((await params).slug);
  if (!x) notFound();
  // A few components show a live download button; they read the latest Hari release.
  const release = await getLatestRelease();
  const live = ITEMS.filter((i) => !i.off || x.off);
  const at = live.indexOf(x);
  const prev = at > 0 ? live[at - 1] : null;
  const next = at >= 0 && at < live.length - 1 ? live[at + 1] : null;
  const siblings = ITEMS.filter((i) => i.group === x.group && i.id !== x.id && !i.off).slice(0, 6);
  const url = `${SITE_URL}${href(x)}`;

  return (
    <>
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "SoftwareSourceCode",
            name: x.name,
            alternateName: [x.aka, x.term],
            description: describe(x),
            url,
            image: `${url}/opengraph-image`,
            codeRepository: REPO_URL,
            programmingLanguage: ["TypeScript", "React", "Tailwind CSS"],
            license: "https://opensource.org/licenses/MIT",
            keywords: x.tags.join(", "),
            genre: x.groupTitle,
            dateCreated: x.added,
            author: { "@type": "Person", name: x.source.name === "GKK" ? SITE.author.name : x.source.name, url: x.source.url },
            isPartOf: { "@type": "WebSite", name: SITE.name, url: SITE_URL },
          },
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: SITE.name, item: SITE_URL },
              { "@type": "ListItem", position: 2, name: x.name, item: url },
            ],
          },
        ]}
      />
      <div className="mx-auto max-w-[88rem] px-4 pt-10 sm:px-8 sm:pt-14">
        <nav aria-label="Breadcrumb" className="mira mb-6 px-1 text-small text-ink-3">
          <Link href="/" className="hover:text-ink">
            Mira
          </Link>
          <span aria-hidden> / </span>
          <span>{x.groupTitle}</span>
        </nav>
        <ComponentPage id={x.id} release={release} />
        <nav aria-label="More components" className="mira mt-16 grid gap-3 px-1 sm:grid-cols-2">
          {prev ? (
            <Link href={href(prev)} className="rounded-tile px-5 py-4 ring-1 ring-hairline transition-shadow duration-200 hover:ring-ink/15">
              <span className="block text-micro text-ink-3">Previous</span>
              <span className="mt-1 block text-body font-medium text-ink">{prev.name}</span>
            </Link>
          ) : (
            <span />
          )}
          {next ? (
            <Link href={href(next)} className="rounded-tile px-5 py-4 text-right ring-1 ring-hairline transition-shadow duration-200 hover:ring-ink/15">
              <span className="block text-micro text-ink-3">Next</span>
              <span className="mt-1 block text-body font-medium text-ink">{next.name}</span>
            </Link>
          ) : null}
        </nav>
        {siblings.length ? (
          <section aria-labelledby="more-title" className="mira mt-12 px-1">
            <h2 id="more-title" className="mira-head text-small font-medium text-ink-3">
              More in {x.groupTitle}
            </h2>
            <ul className="mt-3 flex flex-wrap gap-2">
              {siblings.map((s) => (
                <li key={s.id}>
                  <Link href={href(s)} className="inline-block rounded-chip bg-ink/4 px-3 py-1.5 text-small text-ink-2 hover:text-ink">
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ) : null}
      </div>
    </>
  );
}
