import Link from "next/link";
import type { ReactNode } from "react";
import type { HariReleaseInfo } from "@/lib/releases";
import { AUTHOR, HARI_GITHUB_REPO_URL } from "@/lib/site";
import { HariEmblem } from "@/ui";

const COLUMNS = (release: HariReleaseInfo) =>
  [
    {
      title: "Product",
      links: [
        { label: "Features", href: "/features" },
        { label: "Changelog", href: "/changelog" },
        { label: "Story", href: "/story" },
      ],
    },
    {
      title: "Download",
      links: [
        { label: "Windows", href: release.windowsInstallerUrl, external: true },
        { label: "Android", href: release.androidApkUrl, external: true },
        { label: "Release notes", href: release.releasePageUrl, external: true },
      ],
    },
    {
      title: "Open source",
      links: [
        { label: "GitHub repository", href: HARI_GITHUB_REPO_URL, external: true },
        { label: "Report an issue", href: `${HARI_GITHUB_REPO_URL}/issues`, external: true },
        { label: "MIT License", href: `${HARI_GITHUB_REPO_URL}/blob/HEAD/LICENSE`, external: true },
      ],
    },
  ] as const;

/** The copyright year is the latest release year, so the page stays prerendered (no clock read). */
export function Footer({ release }: { release: HariReleaseInfo }): ReactNode {
  return (
    <footer className="border-t border-hairline">
      <div className="hari-container grid grid-cols-2 gap-x-6 gap-y-12 py-16 md:grid-cols-12 md:py-20">
        <div className="col-span-2 md:col-span-6">
          <Link href="/" className="inline-flex items-center gap-2.5 text-body font-semibold text-ink">
            <HariEmblem size={28} /> Hari
          </Link>
          <p className="mt-4 max-w-[22rem] text-small text-ink-2">
            Everything you work with, in one window. A free, open-source workspace for AI agents on Windows and Android, built on MonoCode.
          </p>
        </div>
        {COLUMNS(release).map((col) => (
          <nav key={col.title} aria-label={col.title} className="md:col-span-2">
            <p className="text-small font-semibold text-ink">{col.title}</p>
            <ul className="mt-4 space-y-2.5">
              {col.links.map((l) => (
                <li key={l.label}>
                  {"external" in l ? (
                    <a href={l.href} target="_blank" rel="noreferrer" className="text-small text-ink-2 hover:text-ink">
                      {l.label}
                    </a>
                  ) : (
                    <Link href={l.href} className="text-small text-ink-2 hover:text-ink">
                      {l.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div className="hari-container">
        <div className="flex flex-wrap justify-between gap-3 border-t border-hairline py-6 text-micro text-ink-3">
          <p>
            © {/^d{4}/.test(release.publishedAt) ? release.publishedAt.slice(0, 4) : "2026"}{" "}
            <a href={AUTHOR.url} target="_blank" rel="noreferrer" className="hover:text-ink">
              {AUTHOR.name}
            </a>
            . Released under the MIT License.
          </p>
          <p className="tabular-nums">Version {release.version}</p>
        </div>
      </div>
    </footer>
  );
}
