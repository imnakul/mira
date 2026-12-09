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
    <div aria-hidden className="motion-safe:animate-pulse px-4 pt-10 sm:px-8 sm:pt-14">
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
      <div className="px-4 pt-10 sm:px-8 sm:pt-14">
        {/* One quiet line: number and path on the left, where it came from on the right. */}
        <div className="mira mb-5 flex flex-wrap items-center justify-between gap-x-6 gap-y-1 px-1 text-small text-ink-3">
          <nav aria-label="Breadcrumb" className="flex items-center gap-3">
            <span className="font-code tabular-nums">{String(x.index).padStart(3, "0")}</span>
            <span>
              <Link href="/" className="hover:text-ink">
                Mira
              </Link>
              <span aria-hidden> / </span>
              <span>{x.groupTitle}</span>
            </span>
          </nav>
          <p>
            From {x.from}
            <span aria-hidden> · </span>
            Source{" "}
            <a href={x.source.url} target="_blank" rel="noreferrer" className="text-ink-2 underline decoration-ink/20 underline-offset-2 hover:text-ink">
              {x.source.name}
            </a>
          </p>
        </div>
        <ComponentPage id={x.id} release={release} />
        {/* A section so the off-screen pause stops the Next card's light loop when scrolled away. */}
        <section aria-label="More components" className="mira mt-16 px-1">
          <nav className="flex items-start justify-between gap-3">
            {prev ? (
              <Link href={href(prev)} className="mira-pager">
                <span className="block text-micro text-ink-3">Previous</span>
                <span className="mt-0.5 block truncate text-small font-medium text-ink">{prev.name}</span>
              </Link>
            ) : (
              <span />
            )}
            {next ? (
              <Link href={href(next)} className="mira-pager mira-pager-next ml-auto text-right">
                <span className="block text-micro text-ink-3">Next</span>
                <span className="mt-0.5 block truncate text-small font-medium text-ink">{next.name}</span>
              </Link>
            ) : null}
          </nav>
        </section>
        {siblings.length ? (
          <section aria-labelledby="more-title" className="mira mt-12 px-1">
            <h2 id="more-title" className="mira-head text-small font-medium text-ink-3">
              More in {x.groupTitle}
            </h2>
            <ul className="mt-3 flex flex-wrap gap-2">
              {siblings.map((s) => (
                <li key={s.id}>
                  <Link href={href(s)} className="mira-ctl bg-ink/4 text-ink-2 hover:text-ink">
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
