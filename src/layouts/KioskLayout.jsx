import { Outlet } from 'react-router-dom'

// Props: none; this layout simply renders the active route inside a fullscreen shell.
export function KioskLayout({ children }) {
  return (
    <div className="h-dvh w-dvw overflow-hidden bg-gray-100">
      <main className="flex h-full w-full items-center justify-center">
        {children ?? <Outlet />}
      </main>
    </div>
  )
}
