import { cacheLife } from "next/cache";
import {
  HARI_APP_REPO_NAME,
  HARI_GITHUB_OWNER,
  HARI_GITHUB_REPO_URL,
  HARI_LATEST_RELEASE_URL,
} from "./site";

export interface HariReleaseInfo {
  version: string;
  tag: string;
  publishedAt: string;
  notes: string;
  releasePageUrl: string;
  windowsInstallerUrl: string;
  windowsInstallerName: string;
  windowsBackupUrl: string;
  androidApkUrl: string;
  androidApkBackupUrl: string;
  androidApkName: string;
  windowsManifestUrl: string;
  androidManifestUrl: string;
  source: "live" | "fallback";
}

interface DesktopLatestJson {
  version?: string;
  notes?: string;
  pub_date?: string;
  platforms?: {
    "windows-x86_64"?: {
      url?: string;
    };
  };
}

interface AndroidLatestJson {
  version?: string;
  versionCode?: number;
  apk?: string;
  apkBackup?: string;
  notes?: string;
}

const FALLBACK_VERSION = "0.16.0-local79";
const FALLBACK_TAG = `hari-v${FALLBACK_VERSION}`;
const FALLBACK_PAGES_BASE = `https://${HARI_GITHUB_OWNER}.github.io/${HARI_APP_REPO_NAME}`;
const RELEASES_LATEST_BASE = `${HARI_GITHUB_REPO_URL}/releases/latest/download`;

function buildFallbackRelease(): HariReleaseInfo {
  const winName = `Hari_${FALLBACK_VERSION}_x64-setup.exe`;
  const apkName = `Hari_${FALLBACK_VERSION}_android.apk`;
  return {
    version: FALLBACK_VERSION,
    tag: FALLBACK_TAG,
    publishedAt: "2026-11-28T19:25:20Z",
    notes: `Hari ${FALLBACK_VERSION}`,
    releasePageUrl: HARI_LATEST_RELEASE_URL,
    windowsInstallerUrl: `${FALLBACK_PAGES_BASE}/${winName}`,
    windowsInstallerName: winName,
    windowsBackupUrl: `${HARI_GITHUB_REPO_URL}/releases/download/${FALLBACK_TAG}/${winName}`,
    androidApkUrl: `${FALLBACK_PAGES_BASE}/${apkName}`,
    androidApkBackupUrl: `${HARI_GITHUB_REPO_URL}/releases/download/${FALLBACK_TAG}/${apkName}`,
    androidApkName: apkName,
    windowsManifestUrl: `${RELEASES_LATEST_BASE}/latest.json`,
    androidManifestUrl: `${RELEASES_LATEST_BASE}/hari-android.json`,
    source: "fallback",
  };
}

function filenameFromUrl(url: string, defaultName: string): string {
  try {
    const pathname = new URL(url).pathname;
    const segment = pathname.split("/").pop();
    return segment && segment.length > 0 ? decodeURIComponent(segment) : defaultName;
  } catch {
    return defaultName;
  }
}

async function fetchJsonSafe<T>(url: string): Promise<T | null> {
  try {
    const response = await fetch(url, {
      headers: {
        Accept: "application/json",
        "User-Agent": "hari-landing-site",
      },
      signal: AbortSignal.timeout(4500),
    });
    if (!response.ok) return null;
    return (await response.json()) as T;
  } catch {
    return null;
  }
}

/**
 * Resolves the latest Windows installer (.exe) and Android APK (.apk) directly
 * from Hari's GitHub release manifests (`latest.json` and `hari-android.json`),
 * cached cleanly via Next.js Cache Components (`minutes` profile).
 */
export async function getLatestRelease(): Promise<HariReleaseInfo> {
  "use cache";
  cacheLife("minutes");

  const fallback = buildFallbackRelease();

  const [desktopRes, androidRes] = await Promise.allSettled([
    fetchJsonSafe<DesktopLatestJson>(`${RELEASES_LATEST_BASE}/latest.json`),
    fetchJsonSafe<AndroidLatestJson>(`${RELEASES_LATEST_BASE}/hari-android.json`),
  ]);

  const desktop = desktopRes.status === "fulfilled" ? desktopRes.value : null;
  const android = androidRes.status === "fulfilled" ? androidRes.value : null;

  if (!desktop && !android) {
    return fallback;
  }

  const version = desktop?.version ?? android?.version ?? fallback.version;
  const tag = `hari-v${version}`;
  const winUrl =
    desktop?.platforms?.["windows-x86_64"]?.url ?? fallback.windowsInstallerUrl;
  const winName = filenameFromUrl(winUrl, `Hari_${version}_x64-setup.exe`);
  const apkUrl = android?.apk ?? fallback.androidApkUrl;
  const apkName = filenameFromUrl(apkUrl, `Hari_${version}_android.apk`);
  const apkBackupUrl =
    android?.apkBackup ??
    `${HARI_GITHUB_REPO_URL}/releases/download/${tag}/${encodeURIComponent(apkName)}`;

  return {
    version,
    tag,
    publishedAt: desktop?.pub_date ?? fallback.publishedAt,
    notes: desktop?.notes ?? android?.notes ?? `Hari ${version}`,
    releasePageUrl: `${HARI_GITHUB_REPO_URL}/releases/tag/${tag}`,
    windowsInstallerUrl: winUrl,
    windowsInstallerName: winName,
    windowsBackupUrl: `${HARI_GITHUB_REPO_URL}/releases/download/${tag}/${encodeURIComponent(winName)}`,
    androidApkUrl: apkUrl,
    androidApkBackupUrl: apkBackupUrl,
    androidApkName: apkName,
    windowsManifestUrl: `${RELEASES_LATEST_BASE}/latest.json`,
    androidManifestUrl: `${RELEASES_LATEST_BASE}/hari-android.json`,
    source: "live",
  };
}
