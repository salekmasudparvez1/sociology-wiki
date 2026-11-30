import { uploadBase64ToImageKit } from './imagekit.ts';

interface WikiSummaryResponse {
  originalimage?: { source?: string };
  thumbnail?: { source?: string };
}

const ALLOWED_WIKI_TITLES: Record<string, string> = {
  'karl-marx': 'Karl_Marx',
  'emile-durkheim': '%C3%89mile_Durkheim',
  'max-weber': 'Max_Weber',
  'auguste-comte': 'Auguste_Comte',
  'georg-simmel': 'Georg_Simmel',
  'web-du-bois': 'W._E._B._Du_Bois',
};

const MAX_REMOTE_IMAGE_BYTES = 5 * 1024 * 1024;
const USER_AGENT = 'SociologyThinkersArchive/1.0 (https://parvez.dev; mailto:salekmasudparvez@gmail.com)';

function isSafeWikimediaUrl(rawUrl: string): boolean {
  try {
    const parsed = new URL(rawUrl);
    return (
      parsed.protocol === 'https:' &&
      (parsed.hostname === 'upload.wikimedia.org' || parsed.hostname.endsWith('.wikimedia.org'))
    );
  } catch {
    return false;
  }
}

export async function seedPortraitToImageKit(
  slug: string
): Promise<{ url: string; fileId: string } | null> {
  const wikiTitle = ALLOWED_WIKI_TITLES[slug];
  if (!wikiTitle) {
    return null;
  }

  try {
    const summaryRes = await fetch(
      `https://en.wikipedia.org/api/rest_v1/page/summary/${wikiTitle}`,
      {
        headers: {
          'User-Agent': USER_AGENT,
          Accept: 'application/json',
        },
        signal: AbortSignal.timeout(10_000),
      }
    );

    if (!summaryRes.ok) {
      return null;
    }

    const summary = (await summaryRes.json()) as WikiSummaryResponse;
    // Prefer thumbnail (~600-960px) or fall back to originalimage; resize width to reasonable portrait size
    const candidateUrl = summary.thumbnail?.source || summary.originalimage?.source;
    if (!candidateUrl || !isSafeWikimediaUrl(candidateUrl)) {
      return null;
    }

    const imgRes = await fetch(candidateUrl, {
      headers: { 'User-Agent': USER_AGENT },
      signal: AbortSignal.timeout(12_000),
    });

    if (!imgRes.ok) {
      return null;
    }

    const rawContentType = (imgRes.headers.get('content-type') || '').split(';')[0].trim().toLowerCase();
    const mimeType =
      rawContentType === 'image/png' ||
      rawContentType === 'image/webp' ||
      rawContentType === 'image/gif' ||
      rawContentType === 'image/jpeg' ||
      rawContentType === 'image/jpg'
        ? rawContentType === 'image/jpg'
          ? 'image/jpeg'
          : rawContentType
        : 'image/jpeg';

    const buffer = Buffer.from(await imgRes.arrayBuffer());
    if (buffer.byteLength === 0 || buffer.byteLength > MAX_REMOTE_IMAGE_BYTES) {
      return null;
    }

    const fileDataUrl = `data:${mimeType};base64,${buffer.toString('base64')}`;
    const uploaded = await uploadBase64ToImageKit({
      fileDataUrl,
      fileName: `${slug}-portrait`,
      folder: 'sociology-thinkers',
    });

    return {
      url: uploaded.url,
      fileId: uploaded.fileId,
    };
  } catch (err) {
    console.warn(`Portrait ImageKit seed skipped for ${slug}: ${(err as Error).message}`);
    return null;
  }
}
