import type { ReactNode } from 'react';

/**
 * Arabic section. The root layout renders <html>, so language and direction are set on
 * this wrapper. All styles use logical properties and [dir="rtl"] selectors.
 */
export default function ArabicLayout({ children }: { children: ReactNode }) {
  return (
    <div lang="ar" dir="rtl" className="locale-ar">
      {children}
    </div>
  );
}
