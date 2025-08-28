import type { DownloadLink } from '../lib/providers';

export function ResultList({ links }: { links: DownloadLink[] }) {
  if (!links?.length) return null;
  return (
    <div className='results'>
      {links.map((l, i) => (
        <div key={i} className='result-item'>
          <p className='title'>{l.url}</p>
          <p className='meta'>
            {l.quality ? `Quality: ${l.quality} · ` : ''}
            {l.source ? `Source: ${l.source}` : 'Direct URL'}
          </p>
          <div className='actions'>
            <a className='btn' href={l.url} download>
              Download
            </a>
            <a className='btn' href={l.url} target='_blank' rel='noopener'>
              Open
            </a>
            <button onClick={() => navigator.clipboard.writeText(l.url)}>
              Copy URL
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
