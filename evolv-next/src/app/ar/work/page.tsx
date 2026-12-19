import type { Metadata } from 'next';
import { WorkPage } from '@/components/pages/WorkPage';
import { buildMetadata } from '@/lib/metadata';

export const metadata: Metadata = buildMetadata('ar', 'work');

export default function Page() {
  return <WorkPage lang="ar" />;
}
