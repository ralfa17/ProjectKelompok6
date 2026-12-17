import React from 'react';

/**
 * Kartu dasar KantinKu: radius 20px, latar #FFFBF6, border tipis #F0E2D3, shadow lembut.
 */
export function Card({
  children,
  interactive = false,
  padding = 'p-4',
  className = '',
  onClick,
  ...props
}) {
  const interactiveClasses = interactive
    ? 'cursor-pointer hover:border-primary/40 active:scale-[0.98] transition-all duration-150'
    : '';

  return (
    <div
      onClick={onClick}
      role={interactive && onClick ? 'button' : undefined}
      tabIndex={interactive && onClick ? 0 : undefined}
      onKeyDown={
        interactive && onClick
          ? (e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onClick(e);
              }
            }
          : undefined
      }
      className={`bg-surface rounded-card border border-subtle shadow-card ${padding} ${interactiveClasses} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
