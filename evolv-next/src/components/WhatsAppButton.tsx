import { ChatIcon } from './Icons';
import { whatsappLink } from '@/lib/site';

/** Floating button that opens WhatsApp directly with a prefilled message. */
export function WhatsAppButton({
  label,
  aria,
  message,
}: {
  label: string;
  aria: string;
  message: string;
}) {
  return (
    <a
      className="wa-float"
      href={whatsappLink(message)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={aria}
    >
      <ChatIcon />
      <span className="wa-float__label">{label}</span>
    </a>
  );
}
