
import React from 'react'
import { Link, useNavigate } from 'react-router-dom'

export default function Navbar(){
  const navigate = useNavigate()
  const user = JSON.parse(localStorage.getItem('user'))

  const logout = ()=>{
    localStorage.removeItem('user')
    localStorage.removeItem('token')
    navigate('/login')
  }

  return (
    <header className="navbar">
      <div className="nav-left">
        <div className="brand">MiniCRM</div>
        <nav className="nav-links">
          <Link to="/dashboard">Dashboard</Link>
          <Link to="/customers">Customers</Link>
        </nav>
      </div>

      <div className="nav-right">
        {user ? (
          <>
            <div className="user-chip">
              <div className="avatar">{user.name ? user.name[0].toUpperCase() : 'U'}</div>
              <div style={{marginLeft:8}}>
                <div style={{fontWeight:600}}>{user.name}</div>
                <div style={{fontSize:12,color:'#475569'}}>{user.email}</div>
              </div>
            </div>
            <button className="btn small" onClick={logout}>Logout</button>
          </>
        ) : (
          <Link className="btn" to="/login">Login</Link>
        )}
      </div>
    </header>
  )
}
