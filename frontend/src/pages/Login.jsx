
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function Login(){
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const handleSubmit = async (e)=>{
    e.preventDefault()
    setLoading(true)
    try{
      const res = await fetch('http://localhost:4000/api/login', {
        method:'POST',
        headers:{'Content-Type':'application/json'},
        body: JSON.stringify({ username, password })
      })
      if(!res.ok) {
        const err = await res.json()
        alert(err.error || 'Login failed')
        setLoading(false)
        return
      }
      const user = await res.json()
      localStorage.setItem('user', JSON.stringify(user))
      localStorage.setItem('token','demo-token')
      navigate('/dashboard')
    }catch(err){
      alert('Network error')
    }finally{
      setLoading(false)
    }
  }

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h2>Sign in to MiniCRM</h2>
        <p className="muted">Enter your credentials to access the dashboard.</p>

        <form onSubmit={handleSubmit}>
          <div className="form-row">
            <label>Username</label>
            <input value={username} onChange={e=>setUsername(e.target.value)} placeholder="admin" />
          </div>
          <div className="form-row">
            <label>Password</label>
            <input type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="admin" />
          </div>

          <div style={{marginTop:12}}>
            <button className="btn" type="submit" disabled={loading}>{loading ? 'Signing in...' : 'Sign in'}</button>
          </div>
        </form>
      </div>
    </div>
  )
}
