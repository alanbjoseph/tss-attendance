// Props: onNumberPress(num), onDelete(), plus an optional className for the grid wrapper.
export function PinPad({ onNumberPress, onDelete, className = '' }) {
  const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, null, 0, 'Delete']

  return (
    <div className={`grid grid-cols-3 gap-3 ${className}`.trim()}>
      {numbers.map((value) => {
        if (value === null) {
          return <div key="empty" aria-hidden="true" />
        }

        const isDelete = value === 'Delete'

        return (
          <button
            key={value}
            type="button"
            aria-label={isDelete ? 'Delete last number' : `Press ${value}`}
            onClick={isDelete ? onDelete : () => onNumberPress?.(value)}
            className="flex h-20 items-center justify-center rounded-lg border border-gray-300 bg-white text-2xl font-semibold text-gray-900 shadow-sm transition-colors hover:bg-gray-50 active:bg-gray-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          >
            {value}
          </button>
        )
      })}
    </div>
  )
}
