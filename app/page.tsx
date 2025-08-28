'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { detectIgKind, expectedPathForKind, normalizeUrl } from '../lib/url';

export default function HomePage() {
  const [url, setUrl] = useState('');
  const [err, setErr] = useState<string | null>(null);
  const router = useRouter();

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErr(null);

    const normalized = normalizeUrl(url);
    const kind = detectIgKind(normalized);
    if (kind === 'unknown') {
      setErr('Please paste a valid Instagram post or reel URL.');
      return;
    }
    const dest = expectedPathForKind(kind);
    router.push(`${dest}?url=${encodeURIComponent(normalized)}`);
  };

  return (
    <main className=''>
      <section className='card'>
        <h2 className='section-title'>Instagram Video Downloader</h2>
        <p className='subtitle'>
          Paste a public Instagram link. We’ll send you to the right tool.
        </p>

        <form onSubmit={onSubmit} style={{ marginTop: 12 }}>
          <label htmlFor='ig-url'>Instagram URL</label>
          <div className='row'>
            <input
              id='ig-url'
              type='url'
              placeholder='https://www.instagram.com/reel/XXXXXXX/'
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              required
            />
            <button type='submit'>Continue</button>
          </div>
        </form>
        {err && <p style={{ marginTop: 12 }}>{err}</p>}
      </section>
    </main>
  );
}
