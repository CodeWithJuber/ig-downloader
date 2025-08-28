export type DownloadLink = { url: string; quality?: string; source?: string };
export type MediaMeta = {
  title?: string;
  author?: string;
  poster?: string;
  pageUrl: string;
};
export type ResolveResult = { links: DownloadLink[]; meta: MediaMeta };

// ---------- helpers ----------
function extractText(
  doc: Document,
  selector: string,
  attr: 'content' | 'inner'
) {
  const el = doc.querySelector(selector);
  if (!el) return undefined;
  return attr === 'content'
    ? el.getAttribute('content') || undefined
    : (el.textContent || undefined)?.trim() || undefined;
}

function withTimeout<T>(
  p: Promise<T>,
  ms: number,
  label = 'timeout'
): Promise<T> {
  return new Promise((resolve, reject) => {
    const t = setTimeout(() => reject(new Error(label)), ms);
    p.then(
      (v) => {
        clearTimeout(t);
        resolve(v);
      },
      (e) => {
        clearTimeout(t);
        reject(e);
      }
    );
  });
}

async function fetchText(url: string) {
  const r = await fetch(url, { redirect: 'follow' as RequestRedirect });
  if (!r.ok) throw new Error(`Fetch ${r.status}`);
  return r.text();
}

// ---------- proxy strategies ----------
async function viaVercel(targetUrl: string): Promise<string> {
  const base = (process.env.NEXT_PUBLIC_VERCEL_PROXY || '').trim();
  if (!base) throw new Error('vercel-proxy-not-configured');
  const u = base.startsWith('http')
    ? `${base}?url=${encodeURIComponent(targetUrl)}`
    : `${base}?url=${encodeURIComponent(targetUrl)}`;
  return withTimeout(fetchText(u), 8000, 'vercel timeout');
}

async function viaGAS(targetUrl: string): Promise<string> {
  const base = (process.env.NEXT_PUBLIC_GAS_PROXY || '').trim();
  if (!base) throw new Error('gas-proxy-not-configured');
  const u = `${base}?url=${encodeURIComponent(targetUrl)}`;
  return withTimeout(fetchText(u), 8000, 'gas timeout');
}

async function viaIsomorphicGit(targetUrl: string): Promise<string> {
  const u = `https://cors.isomorphic-git.org/${targetUrl}`;
  return withTimeout(fetchText(u), 8000, 'isomorphic timeout');
}

async function viaAllOriginsRaw(targetUrl: string): Promise<string> {
  const u = `https://api.allorigins.win/raw?url=${encodeURIComponent(
    targetUrl
  )}`;
  return withTimeout(fetchText(u), 8000, 'allorigins timeout');
}

async function viaJinaReader(targetUrl: string): Promise<string> {
  // Returns a reader-friendly HTML/text. We’ll still try to regex mp4 links as last resort.
  const u = `https://r.jina.ai/http://${targetUrl.replace(/^https?:\/\//, '')}`;
  return withTimeout(fetchText(u), 8000, 'jina timeout');
}

async function getHtml(targetUrl: string): Promise<string> {
  const attempts = [
    () => viaVercel(targetUrl),
    () => viaGAS(targetUrl),
    () => viaIsomorphicGit(targetUrl),
    () => viaAllOriginsRaw(targetUrl),
    () => viaJinaReader(targetUrl),
  ];
  let lastErr: unknown = null;
  for (const fn of attempts) {
    try {
      const html = await fn();
      if (html && html.length > 100) return html;
    } catch (e) {
      lastErr = e;
    }
  }
  throw lastErr || new Error('No proxy succeeded');
}

// ---------- parsing ----------
function extractVideoLinks(html: string): string[] {
  const urls = new Set<string>();
  // Try DOM first (works for all except the Jina reader case)
  try {
    const doc = new DOMParser().parseFromString(html, 'text/html');
    doc
      .querySelectorAll(
        'meta[property="og:video"], meta[property="og:video:secure_url"]'
      )
      .forEach((m) => {
        const v = m.getAttribute('content');
        if (v?.startsWith('http')) urls.add(v);
      });
    const scripts = Array.from(doc.querySelectorAll('script')).map(
      (s) => s.textContent || ''
    );
    const patterns = [
      /"video_url"\s*:\s*"([^"]+)"/g,
      /"fallback_url"\s*:\s*"([^"]+)"/g,
      /"contentUrl"\s*:\s*"([^"]+)"/g,
    ];
    for (const t of scripts) {
      for (const re of patterns) {
        let m: RegExpExecArray | null;
        while ((m = re.exec(t)) !== null) {
          const u = m[1].replace(/\\u0026/g, '&');
          if (u.startsWith('http')) urls.add(u);
        }
      }
    }
  } catch {
    /* non-HTML (reader) */
  }

  // Fallback: plain regex for .mp4 in the whole blob (works with Jina reader text)
  if (urls.size === 0) {
    const re = /https?:\/\/[^\s"'<>]+\.mp4(?:\?[^\s"'<>]*)?/g;
    let m: RegExpExecArray | null;
    while ((m = re.exec(html)) !== null) urls.add(m[0]);
  }
  return Array.from(urls);
}

function extractMeta(html: string, pageUrl: string): MediaMeta {
  try {
    const doc = new DOMParser().parseFromString(html, 'text/html');
    const poster =
      extractText(doc, 'meta[property="og:image"]', 'content') ||
      extractText(doc, 'meta[name="twitter:image"]', 'content');
    const title =
      extractText(doc, 'meta[property="og:title"]', 'content') ||
      extractText(doc, 'title', 'inner');
    const author =
      extractText(doc, 'meta[name="author"]', 'content') || undefined;
    return { poster, title, author, pageUrl };
  } catch {
    return { pageUrl };
  }
}

export async function fetchLinksViaProviders(
  igUrl: string
): Promise<{ links: DownloadLink[]; meta: MediaMeta }> {
  const html = await getHtml(igUrl);
  const links = extractVideoLinks(html).map((u) => ({
    url: u,
    quality: 'unknown',
    source: 'parsed',
  }));
  if (!links.length)
    throw new Error(
      'No direct video URL found. The post may be private or blocked.'
    );
  const meta = extractMeta(html, igUrl);
  return { links, meta };
}
