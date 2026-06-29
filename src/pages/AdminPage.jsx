import { useState } from 'react'
import { Button } from '../components/ui/Button.jsx'
import { Card } from '../components/ui/Card.jsx'
import { Input } from '../components/ui/Input.jsx'
import { FileDropzone } from '../components/admin/FileDropzone.jsx'
import { useAuth } from '../context/AuthContext.jsx'
import { supabase } from '../lib/supabase.js'
import { AdminLayout } from '../layouts/AdminLayout.jsx'

// Props: none; this page is a local prototype dashboard with no backend wiring.
export function AdminPage() {
  const { adminSession, loginAdmin, logoutAdmin } = useAuth()
  const [selectedRole, setSelectedRole] = useState('pin_admin')
  const [password, setPassword] = useState('')
  const [loginError, setLoginError] = useState('')
  const [isLoginLoading, setIsLoginLoading] = useState(false)
  const [parsedJsonArray, setParsedJsonArray] = useState([])
  const [importFileName, setImportFileName] = useState('')
  const [importStatus, setImportStatus] = useState('')
  const [isUploadLoading, setIsUploadLoading] = useState(false)
  const [teacherInitials, setTeacherInitials] = useState('')
  const [newPin, setNewPin] = useState('')
  const [resetStatus, setResetStatus] = useState('')
  const [reportStatus, setReportStatus] = useState('')
  const [isResetLoading, setIsResetLoading] = useState(false)

  const handleLogin = async () => {
    const passwordValue = password

    setIsLoginLoading(true)
    setLoginError('')

    try {
      const { data, error: rpcError } = await supabase.rpc('verify_admin_password', {
        p_role: selectedRole,
        p_password: passwordValue,
      })

      if (rpcError) {
        throw rpcError
      }

      if (data === true) {
        loginAdmin(selectedRole, passwordValue)
        setPassword('')
        setLoginError('')
        return
      }

      throw new Error('Invalid Master Password')
    } catch {
      setLoginError('Invalid Master Password')
    } finally {
      setIsLoginLoading(false)
    }
  }

  const handleFileSelect = (file) => {
    setImportStatus('')
    setParsedJsonArray([])
    setImportFileName(file?.name ?? '')

    if (!file) {
      return
    }

    const reader = new FileReader()

    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result ?? '[]'))

        if (!Array.isArray(parsed)) {
          throw new Error('JSON must be an array')
        }

        setParsedJsonArray(parsed)
        setImportStatus(`Loaded ${parsed.length} records from ${file.name}`)
      } catch {
        setParsedJsonArray([])
        setImportStatus('Unable to read JSON file')
      }
    }

    reader.onerror = () => {
      setParsedJsonArray([])
      setImportStatus('Unable to read JSON file')
    }

    reader.readAsText(file)
  }

  const handleUpload = async () => {
    if (!adminSession?.password) {
      setImportStatus('Admin session is missing')
      return
    }

    if (!parsedJsonArray.length) {
      setImportStatus('Select a JSON file before uploading')
      return
    }

    setIsUploadLoading(true)
    setImportStatus('')

    try {
      const { error: rpcError } = await supabase.rpc('bulk_upsert_students', {
        p_students: parsedJsonArray,
        p_master_password: adminSession.password,
      })

      if (rpcError) {
        throw rpcError
      }

      setImportStatus('Upload complete')
    } catch {
      setImportStatus('Upload failed')
    } finally {
      setIsUploadLoading(false)
    }
  }

  const handleResetTeacherPin = async () => {
    if (!adminSession?.password) {
      setResetStatus('Admin session is missing')
      return
    }

    setIsResetLoading(true)
    setResetStatus('')

    try {
      const { error: rpcError } = await supabase.rpc('reset_teacher_pin', {
        p_initials: teacherInitials.trim().toUpperCase(),
        p_new_pin: newPin,
        p_master_password: adminSession.password,
      })

      if (rpcError) {
        throw rpcError
      }

      setResetStatus('Teacher PIN reset successfully')
      setTeacherInitials('')
      setNewPin('')
    } catch {
      setResetStatus('Unable to reset teacher PIN')
    } finally {
      setIsResetLoading(false)
    }
  }

  if (!adminSession) {
    return (
      <AdminLayout>
        <div className="mx-auto flex min-h-[calc(100dvh-3rem)] w-full max-w-xl items-center px-4 py-6">
          <Card className="w-full space-y-6">
            <div className="space-y-2">
              <h1 className="text-2xl font-semibold text-gray-900">Master Password</h1>
              <p className="text-sm text-gray-600">Select a role and enter the password to unlock the dashboard.</p>
            </div>

            <div className="space-y-2">
              <div className="text-sm font-medium text-gray-700">Role</div>
              <div className="flex flex-col gap-2 sm:flex-row">
                <label className="flex items-center gap-2 rounded-md border border-gray-300 px-3 py-2 text-sm text-gray-900">
                  <input
                    type="radio"
                    name="admin-role"
                    value="pin_admin"
                    checked={selectedRole === 'pin_admin'}
                    onChange={() => setSelectedRole('pin_admin')}
                  />
                  pin_admin
                </label>
                <label className="flex items-center gap-2 rounded-md border border-gray-300 px-3 py-2 text-sm text-gray-900">
                  <input
                    type="radio"
                    name="admin-role"
                    value="data_admin"
                    checked={selectedRole === 'data_admin'}
                    onChange={() => setSelectedRole('data_admin')}
                  />
                  data_admin
                </label>
              </div>
            </div>

            <Input
              label="Password"
              type="password"
              value={password}
              error={loginError}
              onChange={(event) => setPassword(event.target.value)}
              autoComplete="current-password"
              aria-label="Master password"
            />

            <Button type="button" className="w-full" onClick={handleLogin} isLoading={isLoginLoading} disabled={isLoginLoading}>
              Login
            </Button>
          </Card>
        </div>
      </AdminLayout>
    )
  }

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900">Admin Dashboard</h1>
            <p className="mt-1 text-sm text-gray-600">Prototype surface for desktop admin workflows.</p>
            <p className="mt-2 text-sm font-medium text-blue-700">Logged in as: {adminSession.role}</p>
          </div>
          <Button
            type="button"
            variant="secondary"
            onClick={() => {
              setPassword('')
              setLoginError('')
              setParsedJsonArray([])
              setImportFileName('')
              setImportStatus('')
              setTeacherInitials('')
              setNewPin('')
              setResetStatus('')
              setReportStatus('')
              logoutAdmin()
            }}
          >
            Log Out
          </Button>
        </div>

        <div className="rounded-md border border-blue-200 bg-blue-50 px-4 py-3 text-sm font-medium text-blue-800">
          Logged in as: {adminSession.role}
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <Card className="space-y-4">
            <div>
              <h2 className="text-lg font-semibold text-gray-900">Data Import</h2>
              <p className="mt-1 text-sm text-gray-600">Upload CSV or JSON files for future processing.</p>
            </div>

            <FileDropzone onFileSelect={handleFileSelect} />

            {importFileName ? <p className="text-sm text-gray-600">Selected file: {importFileName}</p> : null}
            {importStatus ? <p className="text-sm text-gray-700">{importStatus}</p> : null}

            <Button type="button" className="w-full" onClick={handleUpload} isLoading={isUploadLoading} disabled={isUploadLoading}>
              Upload
            </Button>
          </Card>

          <Card className="space-y-4">
            <div>
              <h2 className="text-lg font-semibold text-gray-900">System Actions</h2>
              <p className="mt-1 text-sm text-gray-600">Quick administrative tools for later integration.</p>
            </div>

            <div className="space-y-4 rounded-md border border-gray-200 p-4">
              <div className="space-y-3">
                <Input
                  label="Teacher Initials"
                  value={teacherInitials}
                  onChange={(event) => setTeacherInitials(event.target.value.toUpperCase().slice(0, 3))}
                  maxLength={3}
                  autoComplete="off"
                  aria-label="Teacher initials for PIN reset"
                />
                <Input
                  label="New PIN"
                  value={newPin}
                  onChange={(event) => setNewPin(event.target.value)}
                  autoComplete="off"
                  aria-label="New teacher PIN"
                />
              </div>

              {resetStatus ? <p className="text-sm text-gray-700">{resetStatus}</p> : null}

              <Button
                type="button"
                variant="secondary"
                className="w-full"
                onClick={handleResetTeacherPin}
                isLoading={isResetLoading}
                disabled={isResetLoading}
              >
                Reset Teacher PIN
              </Button>
            </div>

            <div className="space-y-3">
              {reportStatus ? <p className="text-sm text-gray-700">{reportStatus}</p> : null}
              <Button type="button" variant="secondary" className="w-full" onClick={() => setReportStatus('Reports generation is not wired yet')}>
                Generate Reports
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </AdminLayout>
  )
}
