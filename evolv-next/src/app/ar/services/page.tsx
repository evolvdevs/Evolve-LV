import type { Metadata } from 'next';
import { ServicesPage } from '@/components/pages/ServicesPage';
import { buildMetadata } from '@/lib/metadata';

export const metadata: Metadata = buildMetadata('ar', 'services');

export default function Page() {
  return <ServicesPage lang="ar" />;
}
