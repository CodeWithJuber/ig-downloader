// app/video/page.tsx
import { Suspense } from 'react';
import VideoClient from './VideoClient';

export const dynamic = 'force-dynamic';

export default function VideoPage() {
  return (
    <Suspense fallback={<div>Loading…</div>}>
      <VideoClient />
    </Suspense>
  );
}
