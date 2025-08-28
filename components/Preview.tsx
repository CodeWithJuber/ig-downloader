'use client';

import { useMemo } from 'react';
import type { DownloadLink, MediaMeta } from '../lib/providers';

export function Preview({
  links,
  meta,
}: {
  links: DownloadLink[];
  meta: MediaMeta;
}) {
  const primary = useMemo(() => links[0], [links]);

  return (
    <section className='card' style={{ marginTop: 16 }}>
      <h3 className='section-title'>Preview</h3>
      {primary ? (
        <video
          src={primary.url}
          controls
          poster={meta.poster}
          style={{
            width: '100%',
            borderRadius: 12,
            border: '1px solid var(--border)',
          }}
        />
      ) : meta.poster ? (
        <img
          src={meta.poster}
          alt='Poster'
          style={{ width: '100%', borderRadius: 12 }}
        />
      ) : null}

      <div style={{ marginTop: 12 }}>
        {meta.title && (
          <p style={{ margin: '6px 0' }}>
            <strong>Title:</strong> {meta.title}
          </p>
        )}
        {meta.author && (
          <p style={{ margin: '6px 0' }}>
            <strong>Author:</strong> {meta.author}
          </p>
        )}
        <div className='actions' style={{ marginTop: 10 }}>
          {primary && (
            <a className='btn' href={primary.url} download>
              Download
            </a>
          )}
          {primary && (
            <a
              className='btn'
              href={primary.url}
              target='_blank'
              rel='noopener'
            >
              Open
            </a>
          )}
          <button
            onClick={() => navigator.clipboard.writeText(primary?.url || '')}
          >
            Copy URL
          </button>
          {meta.pageUrl && (
            <a
              className='btn'
              href={meta.pageUrl}
              target='_blank'
              rel='noopener'
            >
              View on Instagram
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
