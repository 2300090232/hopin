import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const API_BASE = "http://localhost:5000";  // Spring Boot backend

export default function Login() {
  const [email, setEmail] = useState('')
  const [pass, setPass] = useState('')
  const nav = useNavigate()

  async function submit(e) {
    e.preventDefault()

    if (!email || !pass) {
      alert("Please enter email and password")
      return
    }

    try {
      const res = await fetch(`${API_BASE}/api/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: email,
          password: pass
        })
      })

      if (!res.ok) {
        const msg = await res.text()
        alert("Login failed: " + msg)
        return
      }

      const user = await res.json()

      // Save user to localStorage (optional but useful)
      localStorage.setItem("hopinUser", JSON.stringify(user))

      // SAME as before (your original behavior)
      alert("Logged in successfully.")
      nav("/book")

    } catch (err) {
      console.error(err)
      alert("Login error: " + err.message)
    }
  }

  return (
    <div style={{minHeight:'100vh', display:'flex', alignItems:'center', justifyContent:'center'}}>
      <div className='card' style={{maxWidth:480}}>
        <h2 style={{marginTop:0}}>Login</h2>

        <form onSubmit={submit}>
          <div className='form-row'>
            <label className='small'>Email</label>
            <input className='input' value={email} onChange={e => setEmail(e.target.value)} />
          </div>

          <div className='form-row'>
            <label className='small'>Password</label>
            <input className='input' type='password' value={pass} onChange={e => setPass(e.target.value)} />
          </div>

          <div style={{display:'flex', gap:10}}>
            <button className='btn btn-primary' type='submit'>Login</button>

            <button
              type='button'
              className='btn'
              style={{background:'#fff', color:'#0f172a', border:'1px solid #e6eef8'}}
              onClick={() => {
                setEmail("demo@demo.com")
                setPass("password")
              }}
            >
              Fill Demo
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
