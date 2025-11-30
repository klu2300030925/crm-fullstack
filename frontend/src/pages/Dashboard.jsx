
import React, { useEffect, useState } from 'react'

export default function Dashboard(){
  const [user, setUser] = useState(null)

  useEffect(()=>{
    const u = JSON.parse(localStorage.getItem('user'))
    setUser(u)
  },[])

  const stats = [
    { title: 'Total Customers', value: 24 },
    { title: 'Leads', value: 8 },
    { title: 'Deals', value: 3 }
  ]

  return (
    <div>
      <div className="page-head">
        <h2>Dashboard</h2>
        {user && <div className="welcome">Welcome back, <strong>{user.name}</strong></div>}
      </div>

      <div className="grid-3" style={{marginTop:12}}>
        {stats.map(s=>(
          <div key={s.title} className="card stat">
            <div className="muted">{s.title}</div>
            <div className="stat-value">{s.value}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
