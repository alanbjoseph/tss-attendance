// Props: onFileSelect(file) and an optional className for the dropzone wrapper.
export function FileDropzone({ onFileSelect, className = '' }) {
  const handleFiles = (files) => {
    const file = files?.[0]

    if (file) {
      onFileSelect?.(file)
    }
  }

  return (
    <label
      className={`flex min-h-40 cursor-pointer flex-col items-center justify-center gap-2 rounded-lg border-2 border-dashed border-gray-300 bg-white px-4 py-6 text-center transition-colors hover:border-gray-400 hover:bg-gray-50 ${className}`.trim()}
      onDragOver={(event) => event.preventDefault()}
      onDrop={(event) => {
        event.preventDefault()
        handleFiles(event.dataTransfer.files)
      }}
    >
      <span className="text-sm font-medium text-gray-900">Drop CSV or JSON file here</span>
      <span className="text-sm text-gray-500">or click to browse</span>
      <input
        type="file"
        accept=".csv,.json,application/json,text/csv"
        className="sr-only"
        onChange={(event) => handleFiles(event.target.files)}
      />
    </label>
  )
}
