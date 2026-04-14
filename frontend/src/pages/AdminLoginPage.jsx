import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { adminLogin } from '../api'

function AdminLoginPage({ onLogin }) {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const submit = async (event) => {
    event.preventDefault()
    setLoading(true)
    setError('')
    try {
      const response = await adminLogin({ username, password })
      onLogin(response.data.token)
      navigate('/admin')
    } catch (loginError) {
      setError(loginError.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-md items-center px-4 py-10">
      <form onSubmit={submit} className="glass-card w-full rounded-2xl p-6">
        <h1 className="text-3xl font-bold">Admin Login</h1>
        <p className="mt-2 text-sm text-zinc-300">Use credentials from backend .env file.</p>
        <label className="mt-5 block text-xs uppercase tracking-[0.2em] text-zinc-300">Username</label>
        <input
          value={username}
          onChange={(event) => setUsername(event.target.value)}
          className="mt-2 w-full rounded-xl border border-white/30 bg-black/30 px-4 py-3"
        />
        <label className="mt-5 block text-xs uppercase tracking-[0.2em] text-zinc-300">Password</label>
        <input
          type="password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          className="mt-2 w-full rounded-xl border border-white/30 bg-black/30 px-4 py-3"
        />
        {error && <p className="mt-3 text-sm text-red-300">{error}</p>}
        <button
          disabled={loading}
          className="mt-6 w-full rounded-xl bg-white px-4 py-3 font-semibold text-black disabled:opacity-60"
        >
          {loading ? 'Signing in...' : 'Sign In'}
        </button>
      </form>
    </main>
  )
}

export default AdminLoginPage
