import { createContext, useCallback, useContext, useMemo, useState } from 'react'
import { useAutoLogout } from '../hooks/useAutoLogout.js'

const AuthContext = createContext(null)

// Props: children only; this provider stores volatile session state in React memory.
export function AuthProvider({ children }) {
  const [currentTeacher, setCurrentTeacher] = useState(null)
  const [adminSession, setAdminSession] = useState(null)

  const loginTeacher = useCallback((teacherData) => {
    setCurrentTeacher(teacherData)
  }, [])

  const logoutTeacher = useCallback(() => {
    setCurrentTeacher(null)
  }, [])

  const loginAdmin = useCallback((role, password) => {
    setAdminSession({ role, password })
  }, [])

  const logoutAdmin = useCallback(() => {
    setAdminSession(null)
  }, [])

  useAutoLogout(() => {
    logoutTeacher()
    logoutAdmin()
  }, 120000)

  const value = useMemo(
    () => ({
      currentTeacher,
      adminSession,
      loginTeacher,
      logoutTeacher,
      loginAdmin,
      logoutAdmin,
    }),
    [adminSession, currentTeacher, loginAdmin, loginTeacher, logoutAdmin, logoutTeacher],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

// Returns the volatile auth/session state and handler functions.
export function useAuth() {
  const context = useContext(AuthContext)

  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }

  return context
}
