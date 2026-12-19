import type { Metadata } from 'next';
import { ServicesPage } from '@/components/pages/ServicesPage';
import { buildMetadata } from '@/lib/metadata';

export const metadata: Metadata = buildMetadata('en', 'services');

export default function Page() {
  return <ServicesPage lang="en" />;
}
