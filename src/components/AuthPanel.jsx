import { useState } from 'react'

export default function AuthPanel({ isAuthenticated, onLogin, onLogout }) {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')

  const handleLogin = (e) => {
    e.preventDefault()
    // Simple demo: any username/password works
    if (username && password) {
      onLogin()
    }
  }

  if (isAuthenticated) {
    return (
      <div className="auth-panel">
        <h2>Welcome back!</h2>
        <p>You are logged in as a user.</p>
        <button onClick={onLogout} className="logout-btn">Logout</button>
      </div>
    )
  }

  return (
    <div className="auth-panel">
      <h2>Login</h2>
      <form onSubmit={handleLogin}>
        <div className="form-group">
          <label htmlFor="username">Username</label>
          <input
            type="text"
            id="username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="password">Password</label>
          <input
            type="password"
            id="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>
        <button type="submit" className="login-btn">Login</button>
      </form>
    </div>
  )
}
