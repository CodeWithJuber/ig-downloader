// lib/url.ts
export type IgKind = 'reel' | 'post' | 'igtv' | 'story' | 'unknown';

export function normalizeUrl(input: string): string {
  try {
    const u = new URL(input.trim());
    // force https + strip tracking params
    u.protocol = 'https:';
    u.search = ''; // we don't need query params usually
    return u.toString();
  } catch {
    return input.trim();
  }
}

export function detectIgKind(url: string): IgKind {
  let u: URL;
  try {
    u = new URL(url);
  } catch {
    return 'unknown';
  }
  const path = u.pathname.toLowerCase();

  // common IG formats
  if (path.startsWith('/reel/')) return 'reel';
  if (path.startsWith('/p/')) return 'post';
  if (path.startsWith('/tv/')) return 'igtv';
  // crude story detection: /stories/<username>/<id> or /s/<id> patterns sometimes show up
  if (path.includes('/stories/')) return 'story';

  return 'unknown';
}

export function expectedPathForKind(kind: IgKind): '/reels' | '/video' {
  // We only have pages for 'reel' and 'post' right now.
  return kind === 'reel' ? '/reels' : '/video';
}

export function isValidForPage(kind: IgKind, page: 'reels' | 'video'): boolean {
  if (page === 'reels') return kind === 'reel';
  if (page === 'video') return kind === 'post' || kind === 'igtv';
  return false;
}
