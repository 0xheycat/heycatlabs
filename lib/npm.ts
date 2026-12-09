export type NpmPackageStats = {
  name: string;
  version: string;
  monthlyDownloads: number | null;
  available: boolean;
};

export async function getNpmPackageStats(
  packageName: string,
  fallbackVersion: string,
): Promise<NpmPackageStats> {
  try {
    const [metaRes, downloadsRes] = await Promise.all([
      fetch(`https://registry.npmjs.org/${encodeURIComponent(packageName)}/latest`, {
        headers: { Accept: 'application/json' },
        signal: AbortSignal.timeout(5000),
        next: { revalidate: 3600 },
      }),
      fetch(
        `https://api.npmjs.org/downloads/point/last-month/${encodeURIComponent(packageName)}`,
        {
          headers: { Accept: 'application/json' },
          signal: AbortSignal.timeout(5000),
          next: { revalidate: 3600 },
        },
      ),
    ]);

    const version = metaRes.ok
      ? (((await metaRes.json()) as { version?: string }).version ?? fallbackVersion)
      : fallbackVersion;
    const monthlyDownloads = downloadsRes.ok
      ? (((await downloadsRes.json()) as { downloads?: number }).downloads ?? null)
      : null;

    return {
      name: packageName,
      version,
      monthlyDownloads,
      available: metaRes.ok || downloadsRes.ok,
    };
  } catch {
    return {
      name: packageName,
      version: fallbackVersion,
      monthlyDownloads: null,
      available: false,
    };
  }
}
