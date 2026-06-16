import { useState } from 'react'
import { login, register } from '../api'

export default function Login() {
  const [mode, setMode] = useState('login')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [nickname, setNickname] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      if (mode === 'login') {
        await login(email, password)
      } else {
        await register(email, password, nickname)
      }
      window.location.hash = '#/'
      window.location.reload()
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="page" style={{ padding: '60px 24px' }}>
      <div className="text-center mb-32">
        <div style={{ fontSize: 48, marginBottom: 16 }}>🍅</div>
        <h1 style={{ fontSize: 28, fontWeight: 700, color: '#1f2937', marginBottom: 8 }}>
          {mode === 'login' ? '欢迎回来' : '创建账号'}
        </h1>
        <p style={{ color: '#9ca3af', fontSize: 15 }}>
          {mode === 'login' ? '登录以同步您的番茄数据' : '注册后数据将自动同步到云端'}
        </p>
      </div>

      <form onSubmit={handleSubmit}>
        {error && (
          <div style={{
            background: '#fef2f2', color: '#dc2626', padding: '12px 16px',
            borderRadius: 12, marginBottom: 16, fontSize: 14, textAlign: 'center',
          }}>
            {error}
          </div>
        )}

        {mode === 'register' && (
          <input
            style={{ marginBottom: 12 }}
            placeholder="昵称"
            value={nickname}
            onChange={(e) => setNickname(e.target.value)}
          />
        )}

        <input
          style={{ marginBottom: 12 }}
          type="email"
          placeholder="邮箱"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          style={{ marginBottom: 20 }}
          type="password"
          placeholder="密码（至少6位）"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          minLength={6}
        />

        <button
          type="submit"
          className="btn-primary"
          style={{ width: '100%', justifyContent: 'center' }}
          disabled={loading}
        >
          {loading ? '处理中...' : mode === 'login' ? '登录' : '注册'}
        </button>
      </form>

      <div style={{ textAlign: 'center', marginTop: 24 }}>
        <button
          onClick={() => { setMode(mode === 'login' ? 'register' : 'login'); setError('') }}
          style={{
            background: 'none', border: 'none', color: '#ef4444',
            fontSize: 15, fontWeight: 500, cursor: 'pointer', fontFamily: 'inherit',
          }}
        >
          {mode === 'login' ? '还没有账号？去注册' : '已有账号？去登录'}
        </button>
      </div>
    </div>
  )
}
