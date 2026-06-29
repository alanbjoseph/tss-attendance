import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext.jsx'
import { AdminPage } from './pages/AdminPage.jsx'
import { KioskPage } from './pages/KioskPage.jsx'
import { isAndroid } from './utils/envDetection.js'

function App() {
  if (isAndroid()) {
    return (
      <AuthProvider>
        <KioskPage />
      </AuthProvider>
    )
  }

  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/" element={<AdminPage />} />
          <Route path="/test-kiosk" element={<KioskPage />} />
        </Routes>
      </Router>
    </AuthProvider>
  )
}

export default App