"use client";

import type { ReactNode } from "react";
import type { HariReleaseInfo } from "@/lib/releases";
import { HARI_GITHUB_REPO_URL } from "@/lib/site";
import { Button, cn, Download, Monitor, Smartphone, Star } from "@/ui";
import { usePlatform } from "@/ui/motion";

interface DownloadButtonsProps {
  release: HariReleaseInfo;
  className?: string;
  /** Show the quiet "Star on GitHub" link. */
  star?: boolean;
  align?: "center" | "start";
}

/**
 * Windows and Android downloads, the visitor's own platform first. Other
 * platforms see where Hari runs and go to the release page. When the live
 * release can't be read, the links already point at the Releases page.
 */
export function DownloadButtons({ release, className, star = true, align = "center" }: DownloadButtonsProps): ReactNode {
  const platform = usePlatform();
  const windows = (
    <Button
      key="win"
      href={release.windowsInstallerUrl}
      download={release.source === "live"}
      size="lg"
      variant={platform === "android" ? "secondary" : "primary"}
      icon={<Monitor />}
      ariaLabel={`Download Hari for Windows, version ${release.version}`}
    >
      Download for Windows
    </Button>
  );
  const android = (
    <Button
      key="android"
      href={release.androidApkUrl}
      download={release.source === "live"}
      size="lg"
      variant={platform === "android" ? "primary" : "secondary"}
      icon={<Smartphone />}
      ariaLabel={`Get the Hari Android app, version ${release.version}`}
    >
      Get the Android app
    </Button>
  );

  return (
    <div className={cn("flex flex-col items-center gap-4", align === "start" && "items-start", className)}>
      <div className={cn("flex flex-wrap items-center gap-3", align === "center" && "justify-center")}>
        {platform === "other" ? (
          <>
            <Button href={release.releasePageUrl} external size="lg" icon={<Download />}>
              Available for Windows and Android
            </Button>
          </>
        ) : platform === "android" ? (
          [android, windows]
        ) : (
          [windows, android]
        )}
      </div>
      {star ? (
        <p className="flex items-center gap-2 text-small leading-none text-ink-3">
          <span>Free and MIT</span>
          <span aria-hidden>·</span>
          <a href={HARI_GITHUB_REPO_URL} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 transition-colors duration-200 hover:text-ink">
            <Star size={13} aria-hidden /> Star on GitHub
          </a>
          <span aria-hidden>·</span>
          <span className="tabular-nums">v{release.version}</span>
        </p>
      ) : null}
    </div>
  );
}
