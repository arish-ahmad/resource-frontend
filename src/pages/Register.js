import React from 'react'

const API_BASE = process.env.REACT_APP_API_BASE_URL || 'http://localhost:8080'

export default function Register() {
  const [result, setResult] = React.useState('')
  const [userName, setUserName] = React.useState('')
  const [email, setEmail] = React.useState('')
  const [password, setPassword] = React.useState('')
  // Backend enum supports only SERVICE_PROVIDER and BORROWER
  const [role, setRole] = React.useState('BORROWER')
  const [busy, setBusy] = React.useState(false)

  const onSubmit = async (e) => {
    e.preventDefault()
    setBusy(true)
    setResult('')
    try {
      const res = await fetch(API_BASE + '/api/users/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        // IMPORTANT: Use JSON keys expected by backend (@JsonProperty)
        // username -> maps to userName; role -> maps to userRole
        body: JSON.stringify({ username: userName, email, password, role }),
      })

      // Read raw text first for better diagnostics, then try JSON
      const raw = await res.text()
      let data = null
      try {
        data = raw ? JSON.parse(raw) : null
      } catch {
        // not JSON; keep raw for debugging if needed
      }

      if (res.status === 201) {
        const id = data?.userId ?? '(no id returned)'
        setResult('Registered: ' + id)
        window.alert(`User registered successfully. User ID: ${id}`)

        // Reset form
        setUserName('')
        setEmail('')
        setPassword('')
        setRole('BORROWER')
      } else {
        const serverMsg =
          (data && (data.message || data.error || data.details)) ||
          raw ||
          `Register failed: ${res.status}`
        setResult(serverMsg)
        window.alert(serverMsg)
      }
    } catch (err) {
      console.error(err)
      setResult('Failed to register.')
      window.alert('Failed to register.')
    } finally {
      setBusy(false)
    }
  }

  return (
    <form onSubmit={onSubmit} className="card form">
      <h2>Register</h2>
      <input
        className="input"
        placeholder="User Name"
        value={userName}
        onChange={(e) => setUserName(e.target.value)}
      />
      <input
        className="input"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <input
        className="input"
        placeholder="Password"
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <label className="label">
        Role:
        <select
          className="select"
          value={role}
          onChange={(e) => setRole(e.target.value)}
        >
          <option value="BORROWER">Borrower</option>
          <option value="SERVICE_PROVIDER">Service Provider</option>
          {/* Backend enum does NOT include BOTH; remove or add to enum if needed */}
        </select>
      </label>
      <button className="button" type="submit" disabled={busy}>
        {busy ? 'Registering…' : 'Register'}
      </button>
      <div>{result}</div>
    </form>
  )
}
