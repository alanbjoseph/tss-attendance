// Props: standard div props plus children and an optional className.
export function Card({ className = '', children, ...props }) {
  return (
    <div className={`rounded-lg border border-gray-200 bg-white p-4 shadow-sm ${className}`.trim()} {...props}>
      {children}
    </div>
  )
}
