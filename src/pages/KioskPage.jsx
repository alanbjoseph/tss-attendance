import { useState } from 'react'
import { Button } from '../components/ui/Button.jsx'
import { Card } from '../components/ui/Card.jsx'
import { Input } from '../components/ui/Input.jsx'
import { PinPad } from '../components/kiosk/PinPad.jsx'
import { useAuth } from '../context/AuthContext.jsx'
import { supabase } from '../lib/supabase.js'
import { KioskLayout } from '../layouts/KioskLayout.jsx'

// Props: none; this page keeps local state only so the keypad and PIN preview stay interactive.
export function KioskPage() {
  const { currentTeacher, loginTeacher, logoutTeacher } = useAuth()
  const [initials, setInitials] = useState('')
  const [pin, setPin] = useState('')
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [students, setStudents] = useState([
    { id: 's1', name: 'Ava Johnson', isPresent: true },
    { id: 's2', name: 'Noah Martinez', isPresent: false },
    { id: 's3', name: 'Mia Chen', isPresent: true },
    { id: 's4', name: 'Liam Brown', isPresent: false },
  ])

  const handleNumberPress = (number) => {
    setPin((currentPin) => (currentPin.length >= 4 ? currentPin : `${currentPin}${number}`))
  }

  const handleDelete = () => {
    if (isLoading) {
      return
    }

    setPin((currentPin) => currentPin.slice(0, -1))
  }

  const handleLogin = async () => {
    const initialsValue = initials.trim().toUpperCase()
    const pinValue = pin

    setIsLoading(true)
    setError('')

    try {
      const { data, error: rpcError } = await supabase.rpc('login_teacher', {
        p_initials: initialsValue,
        p_pin: pinValue,
      })

      if (rpcError) {
        throw rpcError
      }

      if (Array.isArray(data) && data[0]) {
        loginTeacher(data[0])
        setPin('')
        setError('')
        return
      }

      throw new Error('Invalid Initials or PIN')
    } catch {
      setError('Invalid Initials or PIN')
      setPin('')
    } finally {
      setIsLoading(false)
    }
  }

  const handleToggleStudent = (studentId) => {
    setStudents((currentStudents) =>
      currentStudents.map((student) =>
        student.id === studentId ? { ...student, isPresent: !student.isPresent } : student,
      ),
    )
  }

  if (currentTeacher) {
    return (
      <KioskLayout>
        <div className="w-full max-w-4xl px-4">
          <Card className="space-y-6">
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-2">
                <h1 className="text-2xl font-semibold text-gray-900">Welcome, {currentTeacher.name}</h1>
                <p className="text-sm text-gray-600">Classroom Roster</p>
              </div>
              <Button
                type="button"
                variant="secondary"
                onClick={() => {
                  setInitials('')
                  setPin('')
                  setError('')
                  logoutTeacher()
                }}
              >
                Log Out
              </Button>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {students.map((student) => (
                <div key={student.id} className="rounded-lg border border-gray-200 bg-gray-50 p-4">
                  <div className="text-sm font-medium text-gray-900">{student.name}</div>
                  <div className="mt-3 flex items-center justify-between gap-3">
                    <span className={`text-sm font-medium ${student.isPresent ? 'text-green-700' : 'text-gray-500'}`}>
                      {student.isPresent ? 'Present' : 'Absent'}
                    </span>
                    <Button
                      type="button"
                      size="sm"
                      variant={student.isPresent ? 'secondary' : 'primary'}
                      onClick={() => handleToggleStudent(student.id)}
                    >
                      Toggle
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </KioskLayout>
    )
  }

  return (
    <KioskLayout>
      <div className="w-full max-w-md px-4">
        <Card className="space-y-6">
          <div className="space-y-2 text-center">
            <h1 className="text-2xl font-semibold text-gray-900">Teacher Login</h1>
            <p className="text-sm text-gray-600">Enter initials and PIN to continue.</p>
          </div>

          <Input
            label="Initials"
            value={initials}
            error={error}
            onChange={(event) => setInitials(event.target.value.toUpperCase().slice(0, 3))}
            maxLength={3}
            autoComplete="off"
            autoCapitalize="characters"
            aria-label="Teacher initials"
            placeholder="AB"
          />

          <div className="space-y-2">
            <div className="text-sm font-medium text-gray-700">PIN</div>
            <div className="flex items-center justify-center gap-3">
              {Array.from({ length: 4 }).map((_, index) => (
                <span
                  key={index}
                  aria-hidden="true"
                  className={`h-4 w-4 rounded-full border ${index < pin.length ? 'border-blue-600 bg-blue-600' : 'border-gray-300 bg-white'}`}
                />
              ))}
            </div>
          </div>

          <div className={isLoading ? 'pointer-events-none opacity-50' : ''}>
            <PinPad onNumberPress={handleNumberPress} onDelete={handleDelete} />
          </div>

          <Button type="button" className="w-full" onClick={handleLogin} isLoading={isLoading} disabled={isLoading}>
            Login
          </Button>
        </Card>
      </div>
    </KioskLayout>
  )
}
