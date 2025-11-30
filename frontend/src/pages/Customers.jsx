
import React, { useEffect, useState } from 'react'

export default function Customers(){
  const [customers, setCustomers] = useState([])
  const [form, setForm] = useState({ name:'', email:'', phone:'' })
  const [loading, setLoading] = useState(false)

  const fetchCustomers = async ()=>{
    try{
      const res = await fetch('http://localhost:4000/api/customers')
      const data = await res.json()
      setCustomers(data)
    }catch(err){
      alert('Failed to fetch customers')
    }
  }

  useEffect(()=>{ fetchCustomers() }, [])

  const handleAdd = async (e)=>{
    e.preventDefault()
    if(!form.name || !form.email){ alert('Name and email required'); return }
    setLoading(true)
    try{
      const res = await fetch('http://localhost:4000/api/customers', {
        method:'POST',
        headers:{'Content-Type':'application/json'},
        body: JSON.stringify(form)
      })
      if(!res.ok){ const err=await res.json(); alert(err.error||'Failed'); return }
      const added = await res.json()
      setCustomers(prev=>[...prev, added])
      setForm({name:'',email:'',phone:''})
    }catch(err){
      alert('Network error')
    }finally{ setLoading(false) }
  }

  return (
    <div>
      <div className="page-head">
        <h2>Customers</h2>
      </div>

      <div className="card">
        <form className="grid-4" onSubmit={handleAdd}>
          <div>
            <label>Name</label>
            <input value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="Full name" />
          </div>
          <div>
            <label>Email</label>
            <input value={form.email} onChange={e=>setForm({...form,email:e.target.value})} placeholder="name@example.com" />
          </div>
          <div>
            <label>Phone</label>
            <input value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})} placeholder="+91-9876543210" />
          </div>
          <div style={{display:'flex',alignItems:'end'}}>
            <button className="btn" type="submit" disabled={loading}>{loading ? 'Adding...' : 'Add Customer'}</button>
          </div>
        </form>
      </div>

      <div className="card" style={{marginTop:12}}>
        <table className="customers-table">
          <thead><tr><th>Name</th><th>Email</th><th>Phone</th></tr></thead>
          <tbody>
            {customers.map(c=>(
              <tr key={c.id}>
                <td>{c.name}</td>
                <td>{c.email}</td>
                <td>{c.phone}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
