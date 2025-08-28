// app/video/VideoClient.tsx
'use client';

import { useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { ResultList } from '../../components/ResultList';
import { Preview } from '../../components/Preview';
import {
  fetchLinksViaProviders,
  type ResolveResult,
} from '../../lib/providers';
import {
  detectIgKind,
  expectedPathForKind,
  isValidForPage,
  normalizeUrl,
} from '../../lib/url';

export default function VideoClient() {
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [res, setRes] = useState<ResolveResult | null>(null);

  const router = useRouter();
  const params = useSearchParams();

  // Autofill from ?url=
  useEffect(() => {
    const q = params.get('url');
    if (q) setUrl(q);
  }, [params]);

  // If URL isn’t a "video" kind, redirect to the right page
  useEffect(() => {
    if (!url) return;
    const k = detectIgKind(url);
    if (k !== 'unknown' && !isValidForPage(k, 'video')) {
      const dest = expectedPathForKind(k);
      router.replace(`${dest}?url=${encodeURIComponent(url)}`);
    }
  }, [url, router]);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setRes(null);

    const normalized = normalizeUrl(url);
    const k = detectIgKind(normalized);
    if (!isValidForPage(k, 'video')) {
      const dest = expectedPathForKind(k);
      router.push(`${dest}?url=${encodeURIComponent(normalized)}`);
      return;
    }

    setLoading(true);
    try {
      const out = await fetchLinksViaProviders(normalized);
      setRes(out);
    } catch (err: any) {
      setError(err?.message || 'Failed to fetch links');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className='container'>
      <section className='card'>
        <h2 className='section-title'>Instagram Video Downloader</h2>
        <p className='subtitle'>
          Paste a post or IGTV URL to get a preview and download link.
        </p>

        <form onSubmit={onSubmit} style={{ marginTop: 12 }}>
          <label htmlFor='ig-url'>Post/IGTV URL</label>
          <div className='row'>
            <input
              id='ig-url'
              type='url'
              placeholder='https://www.instagram.com/p/XXXXXXX/'
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              required
            />
            <button type='submit' disabled={loading}>
              {loading ? 'Fetching…' : 'Get Links'}
            </button>
          </div>
        </form>

        {error && <p style={{ marginTop: 12 }}>{error}</p>}
        {res && (
          <>
            <Preview links={res.links} meta={res.meta} />
            <ResultList links={res.links} />
          </>
        )}
      </section>
    </main>
  );
}
