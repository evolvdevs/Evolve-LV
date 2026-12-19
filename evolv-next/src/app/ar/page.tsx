import type { Metadata } from 'next';
import { HomePage } from '@/components/pages/HomePage';
import { buildMetadata } from '@/lib/metadata';

export const metadata: Metadata = buildMetadata('ar', 'home');

export default function Page() {
  return <HomePage lang="ar" />;
}
