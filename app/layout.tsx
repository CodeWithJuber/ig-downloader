import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://your-domain.example'),
  title: {
    default: 'Instagram Video Downloader — Free, Fast & Secure',
    template: '%s | IG Downloader',
  },
  description:
    'Download Instagram Reels, Videos, and Posts in one click. 100% free static site. No login.',
  applicationName: 'Instagram Video Downloader',
  openGraph: {
    title: 'Instagram Video Downloader',
    description:
      'A fast, free Instagram video downloader for Reels, Posts, and more.',
    url: 'https://your-domain.example/',
    siteName: 'IG Downloader',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang='en'>
      <body>
        <header className='header'>
          <div className='container' style={{ paddingBottom: 8 }}>
            <div className='brand'>
              <span className='dot' />
              <h1>IG Downloader</h1>
            </div>
            <nav className='nav'>
              <a href='/'>Home</a>
              <a href='/reels'>Reels</a>
              <a href='/video'>Video</a>
              <a href='/faq'>FAQ</a>
              <a href='/privacy'>Privacy</a>
              <a href='/terms'>Terms</a>
            </nav>
          </div>
        </header>

        <div className='main'>
          <div className='container'>{children}</div>
        </div>

        <footer className='container footer'>
          <div className='links'>
            <a href='/reels'>Reels Downloader</a>
            <a href='/video'>Video Downloader</a>
            <a href='/faq'>FAQ</a>
            <a href='/privacy'>Privacy</a>
            <a href='/terms'>Terms</a>
          </div>
          <p>
            © <span id='year'></span> IG Downloader
          </p>
          <script
            dangerouslySetInnerHTML={{
              __html: `document.getElementById('year').textContent = new Date().getFullYear();`,
            }}
          />
        </footer>
      </body>
    </html>
  );
}
