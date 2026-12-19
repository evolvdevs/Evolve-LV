import type { Metadata } from 'next';
import { AboutPage } from '@/components/pages/AboutPage';
import { buildMetadata } from '@/lib/metadata';

export const metadata: Metadata = buildMetadata('ar', 'about');

export default function Page() {
  return <AboutPage lang="ar" />;
}
