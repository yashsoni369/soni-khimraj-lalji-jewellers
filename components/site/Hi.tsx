import type { ReactNode } from 'react';

// A short Hindi line that supports (never replaces) the English copy beside it.
// Devanagari breaks with letter-spacing or uppercase, so this never uses .kicker or tracking-*.
export const Hi = ({ children, className = '', inline = false }: { children: ReactNode; className?: string; inline?: boolean }) =>
  inline ? (
    <span lang="hi" className={`font-deva ${className}`}>
      {children}
    </span>
  ) : (
    <p lang="hi" className={`font-deva leading-[1.7] ${className}`}>
      {children}
    </p>
  );
