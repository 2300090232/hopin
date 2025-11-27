import React, { useState, useEffect } from 'react'

const API_BASE = 'http://localhost:5000'   // Spring Boot backend

export default function BookRide() {
  const [from, setFrom] = useState('')
  const [to, setTo] = useState('')
  const [time, setTime] = useState('')
  const [notes, setNotes] = useState('')
  const [confirmed, setConfirmed] = useState(null)
  const [favorites, setFavorites] = useState(
    () => JSON.parse(localStorage.getItem('hopin_favorites') || '[]')
  )
  const [fare, setFare] = useState(null)
  const [friends, setFriends] = useState(1)
  const [ratings, setRatings] = useState([])

  useEffect(() => {
    localStorage.setItem('hopin_favorites', JSON.stringify(favorites))
  }, [favorites])

  function saveFavorite() {
    if (!from || !to) return alert('Enter from and to before saving.')
    const fav = { from, to, id: Date.now() }
    setFavorites((prev) => [fav, ...prev])
    alert('Saved route to favorites.')
  }

  function useFavorite(f) {
    setFrom(f.from)
    setTo(f.to)
  }

  function calculateFare() {
    if (!from || !to) return alert('Enter both locations to estimate fare.')
    const distance = Math.floor(Math.random() * 15) + 3
    const perKm = 18
    const total = distance * perKm
    setFare({ distance, total })
  }

  function splitFare() {
    if (!fare) return alert('Estimate fare first!')
    if (friends < 1) return alert('Number of people must be at least 1')
    const share = (fare.total / friends).toFixed(2)
    alert(`Each person pays ₹${share}`)
  }

  // CHANGED: now async, sends data to backend
  async function bookNow(e) {
    e.preventDefault()
    if (!from || !to) return alert('Enter pickup & dropoff.')

    // get logged-in user (saved in Login.jsx)
    const stored = localStorage.getItem('hopinUser')
    if (!stored) {
      alert('Please login first.')
      return
    }
    let user
    try {
      user = JSON.parse(stored)
    } catch {
      alert('Login info corrupted. Please login again.')
      return
    }
    const userId = user.id || user.userId || user.user?.id
    if (!userId) {
      alert('Could not find user id. Please login again.')
      return
    }

    const estFare =
      fare && fare.total ? fare.total : Math.round(Math.random() * 200 + 50)
    const eta = Math.max(2, Math.round(Math.random() * 12))

    // local booking object (same as before)
    const booking = {
      from,
      to,
      time,
      notes,
      estFare,
      eta,
      ref: 'HP-' + Math.floor(Math.random() * 90000 + 10000),
    }

    try {
      const res = await fetch(`${API_BASE}/api/rides/book`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId,
          from,
          to,
          estFare,
          eta,
        }),
      })

      if (!res.ok) {
        const msg = await res.text()
        console.error('Book ride failed:', msg)
        alert('Booking failed: ' + (msg || res.status))
        return
      }

      const ride = await res.json() // RideResponse from backend
      console.log('Ride saved in backend:', ride)
    } catch (err) {
      console.error(err)
      alert('Booking error: ' + err.message)
      return
    }

    // SAME UI behavior as before
    setConfirmed(booking)
    setRatings((prev) => [
      { ref: booking.ref, driver: 'Driver A', rating: 0 },
      ...prev,
    ])
  }

  return (
    <div style={{ minHeight: '100vh', padding: 28 }}>
      <div
        className='card'
        style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}
      >
        <div>
          <h2 style={{ margin: 0 }}>Book a Ride</h2>
          <p className='small'>
            Enter pickup and dropoff, get an estimated fare and ETA (demo).
          </p>
        </div>
        <div className='small'>Saved places • Favorites • Ride later</div>
      </div>

      <div className='card' style={{ marginTop: 16 }}>
        <form onSubmit={bookNow}>
          <div className='form-row'>
            <label className='small'>Pickup location</label>
            <input
              className='input'
              value={from}
              onChange={(e) => setFrom(e.target.value)}
              placeholder='e.g. MG Road'
              required
            />
          </div>
          <div className='form-row'>
            <label className='small'>Dropoff location</label>
            <input
              className='input'
              value={to}
              onChange={(e) => setTo(e.target.value)}
              placeholder='e.g. Airport'
              required
            />
          </div>
          <div style={{ display: 'flex', gap: 12, marginBottom: 12 }}>
            <button
              type='button'
              className='btn btn-primary'
              onClick={calculateFare}
            >
              💰 Estimate Fare
            </button>
            <button type='button' className='btn' onClick={saveFavorite}>
              📍 Save Favorite
            </button>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                marginLeft: 'auto',
              }}
            >
              <label className='small'>Split</label>
              <input
                type='number'
                min='1'
                value={friends}
                onChange={(e) => setFriends(Number(e.target.value))}
                className='input'
                style={{ width: 80 }}
              />
              <button type='button' className='btn' onClick={splitFare}>
                🤝 Split Fare
              </button>
            </div>
          </div>

          <div className='form-row'>
            <label className='small'>When</label>
            <input
              className='input'
              type='datetime-local'
              value={time}
              onChange={(e) => setTime(e.target.value)}
            />
          </div>
          <div className='form-row'>
            <label className='small'>Notes (optional)</label>
            <input
              className='input'
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder='Share pickup instructions'
            />
          </div>

          <div style={{ display: 'flex', gap: 12 }}>
            <button className='btn btn-primary' type='submit'>
              🚗 Book Now
            </button>
            <button
              type='button'
              className='btn'
              style={{
                background: '#fff',
                color: '#0f172a',
                border: '1px solid #e6eef8',
              }}
              onClick={() => {
                setFrom('Home')
                setTo('Office')
              }}
            >
              Fill Example
            </button>
          </div>
        </form>
      </div>

      {favorites.length > 0 && (
        <div className='card' style={{ marginTop: 16 }}>
          <h3 style={{ marginTop: 0 }}>Saved Routes</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {favorites.map((f) => (
              <div
                key={f.id}
                className='feature-card'
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}
              >
                <div
                  onClick={() => useFavorite(f)}
                  style={{ cursor: 'pointer' }}
                >
                  {f.from} ➜ {f.to}
                </div>
                <div style={{ display: 'flex', gap: 8 }}>
                  <button
                    className='btn'
                    onClick={() => {
                      navigator.clipboard?.writeText(f.from + ' → ' + f.to)
                      alert('Copied route to clipboard')
                    }}
                  >
                    Copy
                  </button>
                  <button
                    className='btn'
                    onClick={() =>
                      setFavorites((prev) =>
                        prev.filter((x) => x.id !== f.id)
                      )
                    }
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {fare && (
        <div className='card' style={{ marginTop: 16 }}>
          <h3 style={{ marginTop: 0 }}>Fare Estimate</h3>
          <p className='small'>Distance (demo): {fare.distance} km</p>
          <p>Estimated fare: ₹{fare.total}</p>
        </div>
      )}

      {confirmed && (
        <div className='card' style={{ marginTop: 16 }}>
          <h3 style={{ marginTop: 0 }}>Booking Confirmed</h3>
          <p className='small'>
            Ref: <strong>{confirmed.ref}</strong>
          </p>
          <p>
            From: {confirmed.from} → To: {confirmed.to}
          </p>
          <p>When: {confirmed.time || 'ASAP'}</p>
          <p>
            Estimated fare: ₹{confirmed.estFare} • Driver ETA: {confirmed.eta}{' '}
            min
          </p>
          <p className='small'>
            Note: This is a frontend demo — no real driver is assigned.
          </p>
          <div style={{ marginTop: 12 }}>
            <a href='/ratings' className='btn btn-green'>
              ⭐ Rate Driver
            </a>
          </div>
        </div>
      )}
    </div>
  )
}
