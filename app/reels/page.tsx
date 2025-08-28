// app/reels/page.tsx  (Server Component)
import { Suspense } from 'react';
import ReelsClient from './ReelsClient';

export const dynamic = 'force-dynamic';

export default function ReelsPage() {
  return (
    <Suspense fallback={<div>Loading…</div>}>
      <ReelsClient />
    </Suspense>
  );
}
