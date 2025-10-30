import React from 'react'
import { useNavigate } from 'react-router-dom'
import { useSession } from './session'

const API_BASE = process.env.REACT_APP_API_BASE_URL || 'http://localhost:8080'

export default function Login() {
  const { login, setActiveRole } = useSession()
  const [userId, setUserId] = React.useState('')
  const [userName, setUserName] = React.useState('') // collected but not used for matching
  const [busy, setBusy] = React.useState(false)
  const [error, setError] = React.useState('')
  const navigate = useNavigate()

  const onSubmit = async (e) => {
    e.preventDefault()
    setBusy(true)
    setError('')

    const trimmedId = userId.trim()
    if (!trimmedId) {
      setError('Please enter a User ID.')
      setBusy(false)
      return
    }

    try {
      const res = await fetch(`${API_BASE}/api/users/${encodeURIComponent(trimmedId)}`, {
        method: 'GET',
        headers: { 'Accept': 'application/json' },
      })

      const raw = await res.text()
      let data = null
      try {
        data = raw ? JSON.parse(raw) : null
      } catch {
        // not JSON
      }

      if (res.ok) {
        const user = data
        if (!user || !user.userId) {
          setError('Login succeeded but response is missing user data.')
          return
        }

        // We ignore the entered userName and trust backend’s user.userName
        login(user)

        const normalizedRole =
          user.userRole === 'SERVICE_PROVIDER' ? 'SERVICE_PROVIDER' : 'BORROWER'
        setActiveRole(normalizedRole)

        navigate(
          normalizedRole === 'SERVICE_PROVIDER' ? '/sp/items' : '/borrower/items'
        )
      } else if (res.status === 404) {
        setError('User ID not found.')
      } else {
        const msg =
          (data && (data.message || data.error || data.details)) ||
          raw ||
          `Login failed: ${res.status}`
        setError(msg)
      }
    } catch (err) {
      console.error(err)
      setError('Network or server error while logging in.')
    } finally {
      setBusy(false)
    }
  }

  return (
    <form onSubmit={onSubmit} className="card form">
      <h2>Login (by User ID)</h2>
      <input
        className="input"
        placeholder="User ID"
        value={userId}
        onChange={(e) => setUserId(e.target.value)}
        autoComplete="off"
      />
      <input
        className="input"
        placeholder="User Name (ignored for matching)"
        value={userName}
        onChange={(e) => setUserName(e.target.value)}
        autoComplete="off"
      />
      <button className="button" type="submit" disabled={busy}>
        {busy ? 'Signing in…' : 'Sign In'}
      </button>
      {error && <div className="error">{error}</div>}
    </form>
  )
}
