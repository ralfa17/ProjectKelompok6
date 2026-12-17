import React, { useId } from 'react';

/**
 * Komponen Input dengan label jelas, pesan error terhubung aria-invalid, dan radius 16px.
 */
export function Input({
  label,
  error,
  helperText,
  leftIcon,
  rightElement,
  className = '',
  id: customId,
  ...props
}) {
  const autoId = useId();
  const id = customId || autoId;

  return (
    <div className={`w-full ${className}`}>
      {label && (
        <label
          htmlFor={id}
          className="block text-sm font-semibold text-ink mb-1.5"
        >
          {label}
        </label>
      )}
      <div className="relative flex items-center">
        {leftIcon && (
          <span className="absolute left-3.5 text-ink-muted pointer-events-none flex items-center">
            {leftIcon}
          </span>
        )}
        <input
          id={id}
          aria-invalid={Boolean(error)}
          className={`w-full min-h-[44px] rounded-chip bg-surface border px-4 py-2.5 text-sm text-ink placeholder:text-ink-muted/75 transition-colors focus:outline-none focus:ring-2 focus:ring-primary/25 ${
            leftIcon ? 'pl-11' : ''
          } ${rightElement ? 'pr-12' : ''} ${
            error
              ? 'border-red-600 focus:border-red-600 focus:ring-red-200'
              : 'border-subtle focus:border-primary'
          }`}
          {...props}
        />
        {rightElement && (
          <div className="absolute right-1.5 flex items-center">{rightElement}</div>
        )}
      </div>
      {error && (
        <p className="mt-1.5 text-xs font-semibold text-red-700" role="alert">
          {error}
        </p>
      )}
      {!error && helperText && (
        <p className="mt-1.5 text-xs text-ink-muted">{helperText}</p>
      )}
    </div>
  );
}
