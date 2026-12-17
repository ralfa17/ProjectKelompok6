import React from 'react';
import { Check } from 'lucide-react';

/**
 * Stepper progres pesanan (Diterima -> Diproses -> Siap Diambil -> Selesai).
 * Prinsip IMK: Visibility of system status (Nielsen).
 */
export function Stepper({ steps = [], currentKey }) {
  const currentIndex = Math.max(
    0,
    steps.findIndex((s) => s.key === currentKey)
  );

  return (
    <ol className="flex items-start justify-between w-full gap-1" aria-label="Status pesanan">
      {steps.map((step, idx) => {
        const isDone = idx < currentIndex;
        const isActive = idx === currentIndex;

        return (
          <li key={step.key} className="flex-1 flex flex-col items-center text-center relative">
            {idx > 0 && (
              <div
                className={`absolute top-4 right-1/2 w-full h-1 -z-0 ${
                  idx <= currentIndex ? 'bg-primary' : 'bg-subtle'
                }`}
                aria-hidden="true"
              />
            )}

            <div
              className={`relative z-10 w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-colors ${
                isDone
                  ? 'bg-primary text-white'
                  : isActive
                  ? 'bg-primary-hover text-white ring-4 ring-primary-soft'
                  : 'bg-canvas border border-subtle text-ink-muted'
              }`}
              aria-current={isActive ? 'step' : undefined}
            >
              {isDone ? <Check className="w-4 h-4" strokeWidth={2.25} /> : idx + 1}
            </div>

            <span
              className={`mt-2 text-xs leading-tight ${
                isActive || isDone
                  ? 'font-bold text-ink'
                  : 'font-medium text-ink-muted'
              }`}
            >
              {step.label}
            </span>
          </li>
        );
      })}
    </ol>
  );
}
