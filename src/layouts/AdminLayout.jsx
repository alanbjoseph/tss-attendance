import { Outlet } from 'react-router-dom'

// Props: none; this layout reserves a fixed sidebar and a scrolling content area.
export function AdminLayout({ children }) {
  return (
    <div className="min-h-dvh bg-gray-100">
      <aside className="fixed left-0 top-0 h-dvh w-64 border-r border-gray-200 bg-white p-4">
        <div className="text-sm font-semibold text-gray-900">Admin Navigation</div>
      </aside>
      <main className="ml-64 min-h-dvh overflow-y-auto p-6">
        {children ?? <Outlet />}
      </main>
    </div>
  )
}
