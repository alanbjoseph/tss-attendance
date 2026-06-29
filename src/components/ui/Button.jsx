import { forwardRef } from 'react'

const variantClasses = {
  primary: 'bg-blue-600 text-white hover:bg-blue-700 focus-visible:outline-blue-600',
  secondary: 'border border-gray-300 bg-white text-gray-900 hover:bg-gray-50 focus-visible:outline-gray-400',
  danger: 'bg-red-600 text-white hover:bg-red-700 focus-visible:outline-red-600',
  ghost: 'bg-transparent text-gray-900 hover:bg-gray-100 focus-visible:outline-gray-400',
}

const sizeClasses = {
  sm: 'h-8 px-3 text-sm',
  md: 'h-10 px-4 text-sm',
  lg: 'h-12 px-5 text-base',
}

// Props: variant, size, isLoading, disabled, standard button props, and children.
export const Button = forwardRef(function Button(
  {
    variant = 'primary',
    size = 'md',
    isLoading = false,
    disabled = false,
    className = '',
    type = 'button',
    children,
    ...props
  },
  ref,
) {
  const isDisabled = disabled || isLoading
  const resolvedVariant = variantClasses[variant] ?? variantClasses.primary
  const resolvedSize = sizeClasses[size] ?? sizeClasses.md

  return (
    <button
      ref={ref}
      type={type}
      disabled={isDisabled}
      aria-busy={isLoading || undefined}
      className={`inline-flex items-center justify-center gap-2 rounded-md font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${resolvedVariant} ${resolvedSize} ${className}`.trim()}
      {...props}
    >
      {isLoading ? <span className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" aria-hidden="true" /> : null}
      <span>{children}</span>
    </button>
  )
})
