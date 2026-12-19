import type { Metadata } from 'next';
import { ContactPage } from '@/components/pages/ContactPage';
import { buildMetadata } from '@/lib/metadata';

export const metadata: Metadata = buildMetadata('ar', 'contact');

export default function Page() {
  return <ContactPage lang="ar" />;
}
