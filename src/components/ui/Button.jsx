import React from 'react';

const VARIANTS = {
  // Menggunakan primary-hover (#C92A1E) sebagai latar tombol solid agar kontras teks putih >= 4.5:1 (WCAG AA)
  primary:
    'bg-primary-hover text-white hover:bg-[#b52318] active:scale-[0.96] shadow-card',
  secondary:
    'bg-canvas text-ink border border-subtle hover:bg-subtle/60 active:scale-[0.96]',
  outline:
    'bg-surface border border-primary text-primary-hover hover:bg-primary-soft active:scale-[0.96]',
  white:
    'bg-white text-accent-blue hover:bg-white/90 active:scale-[0.96] font-bold',
  ghost:
    'bg-transparent text-ink hover:bg-subtle/50 active:scale-[0.96]',
  danger:
    'bg-red-700 text-white hover:bg-red-800 active:scale-[0.96]',
};

const SIZES = {
  sm: 'min-h-[44px] px-4 text-sm',
  md: 'min-h-[44px] px-5 text-sm',
  lg: 'min-h-[48px] px-6 text-base',
};

/**
 * Tombol utama Design System KantinKu.
 * Prinsip IMK: Hukum Fitts (area sentuh minimal 44px), tombol bulat penuh, animasi tap 0.96.
 */
export function Button({
  children,
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  disabled = false,
  loading = false,
  type = 'button',
  className = '',
  ...props
}) {
  return (
    <button
      type={type}
      disabled={disabled || loading}
      className={`inline-flex items-center justify-center gap-2 rounded-full font-bold transition-all duration-150 select-none disabled:opacity-50 disabled:cursor-not-allowed disabled:active:scale-100 ${
        VARIANTS[variant] || VARIANTS.primary
      } ${SIZES[size] || SIZES.md} ${fullWidth ? 'w-full' : ''} ${className}`}
      {...props}
    >
      {loading && (
        <span
          className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent"
          aria-hidden="true"
        />
      )}
      {children}
    </button>
  );
}
