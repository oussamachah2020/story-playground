import type { ComponentPropsWithRef } from 'react'
import './Button.css'

export interface ButtonProps extends ComponentPropsWithRef<'button'> {
  /** Visual priority. Use one primary action per section. */
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger'
  /** Small (32px), medium (40px), or large (48px). */
  size?: 'small' | 'medium' | 'large'
  /** Prevent interaction and show a spinner while work is pending. */
  loading?: boolean
}

/** An accessible native button. Defaults to type="button" to avoid accidental form submission. */
export function Button({
  variant = 'primary',
  size = 'medium',
  loading = false,
  disabled = false,
  type = 'button',
  className = '',
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      {...props}
      type={type}
      className={`button button--${variant} button--${size} ${className}`.trim()}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
    >
      {loading && <span className="button__spinner" aria-hidden="true" />}
      {children}
    </button>
  )
}
