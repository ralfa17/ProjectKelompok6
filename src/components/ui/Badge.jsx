import React from 'react';

const TONES = {
  neutral: 'bg-canvas text-ink-muted border border-subtle',
  open: 'bg-status-open/15 text-[#1F7A44]',
  closed: 'bg-status-closed/25 text-ink-muted',
  primary: 'bg-primary-soft text-primary-hover',
  blue: 'bg-accent-blue/10 text-accent-blue',
};

/**
 * Badge status dan label kategori dengan kontras WCAG AA.
 */
export function Badge({ children, tone = 'neutral', className = '' }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold leading-none whitespace-nowrap ${
        TONES[tone] || TONES.neutral
      } ${className}`}
    >
      {children}
    </span>
  );
}
