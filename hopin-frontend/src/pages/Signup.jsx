import React, { useState } from 'react'

const API_BASE = 'http://localhost:5000'   // Spring Boot URL

export default function Signup() {
  const [form, setForm] = useState({ name: '', email: '', password: '' })

  const handleSignup = async () => {
    // simple validation
    if (!form.name || !form.email || !form.password) {
      alert('Please fill all fields')
      return
    }

    try {
      const res = await fetch(`${API_BASE}/api/auth/signup`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })

      if (!res.ok) {
        const msg = await res.text()
        alert('Signup failed: ' + (msg || res.status))
        return
      }

      const user = await res.json()
      console.log('Signed up user:', user)

      // keep same style of message as before
      alert('Signup successful — account created!')
    } catch (err) {
      console.error(err)
      alert('Signup failed: ' + err.message)
    }
  }

  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundImage:
          'url(https://images.unsplash.com/photo-1496307042754-b4aa456c4a2d?q=80&w=1400&auto=format&fit=crop)',
        backgroundSize: 'cover',
      }}
    >
      <div
        style={{
          background: 'rgba(0,0,0,0.6)',
          padding: 20,
          borderRadius: 12,
          width: 420,
        }}
        className='card'
      >
        <h2 style={{ marginTop: 0 }}>Create your HopIN account</h2>
        <div className='form-row'>
          <label className='small'>Full name</label>
          <input
            className='input'
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder='Jane Doe'
          />
        </div>
        <div className='form-row'>
          <label className='small'>Email</label>
          <input
            className='input'
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder='you@example.com'
          />
        </div>
        <div className='form-row'>
          <label className='small'>Password</label>
          <input
            className='input'
            type='password'
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            placeholder='Choose a secure password'
          />
        </div>
        {/* only this line changed */}
        <button className='btn btn-green' onClick={handleSignup}>
          📝 Sign up
        </button>
        <p className='small' style={{ marginTop: 10 }}>
          By signing up you agree to our terms. This is a demo frontend only.
        </p>
      </div>
    </div>
  )
}
