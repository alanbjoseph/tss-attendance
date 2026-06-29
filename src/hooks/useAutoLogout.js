import { useEffect, useRef } from 'react'

// Props: a logout callback and the inactivity timeout in milliseconds.
export function useAutoLogout(logoutCallback, timeoutMs) {
  const timeoutRef = useRef(null)

  useEffect(() => {
    if (typeof logoutCallback !== 'function' || typeof timeoutMs !== 'number') {
      return undefined
    }

    const resetTimeout = () => {
      if (timeoutRef.current) {
        window.clearTimeout(timeoutRef.current)
      }

      timeoutRef.current = window.setTimeout(() => {
        logoutCallback()
      }, timeoutMs)
    }

    const events = ['mousemove', 'keydown', 'touchstart', 'click']

    events.forEach((eventName) => {
      window.addEventListener(eventName, resetTimeout)
    })

    resetTimeout()

    return () => {
      if (timeoutRef.current) {
        window.clearTimeout(timeoutRef.current)
      }

      events.forEach((eventName) => {
        window.removeEventListener(eventName, resetTimeout)
      })
    }
  }, [logoutCallback, timeoutMs])
}
