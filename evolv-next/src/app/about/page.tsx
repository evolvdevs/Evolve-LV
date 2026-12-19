import type { Metadata } from 'next';
import { AboutPage } from '@/components/pages/AboutPage';
import { buildMetadata } from '@/lib/metadata';

export const metadata: Metadata = buildMetadata('en', 'about');

export default function Page() {
  return <AboutPage lang="en" />;
}
