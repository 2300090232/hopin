import React from 'react'
import { Link } from 'react-router-dom'

export default function Welcome() {
  return (
    <div className='hero-wrap' style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1502877338535-766e1452684a?q=80&w=1920&auto=format&fit=crop)' }}>
      <div className='hero-overlay'>
        <div className='hero-card'>
          <div className='hero-left'>
            <div className='logo-row'>
              <span style={{fontSize:28}}>🚘</span>
              <div style={{fontWeight:700, fontSize:18}}>HopIN</div>
            </div>

            <h1 className='h1'>Share rides. <br/> Save money. <br/> Meet people.</h1>
            <p className='lead'>Quickly book a ride, get matched with drivers, or offer a ride — all in one app made for easy and eco-friendly commuting.</p>

            <div style={{display:'flex', gap:12}}>
              <Link to='/book' className='btn btn-primary'>🚗 Book a Ride</Link>
              <Link to='/signup' className='btn btn-green'>📝 Sign Up</Link>
            </div>
          </div>

          <div className='features-grid'>
            <div className='feature-card'>
              <div className='feature-icon'>📍</div>
              <h4>Save Favorite Locations</h4>
              <p className='small'>Easily choose saved home, work, or frequent routes when booking.</p>
            </div>

            <div className='feature-card'>
              <div className='feature-icon'>💰</div>
              <h4>Estimated Fare Preview</h4>
              <p className='small'>View fare estimates instantly before you confirm your ride.</p>
            </div>

            <div className='feature-card'>
              <div className='feature-icon'>🤝</div>
              <h4>Split Fare with Friends</h4>
              <p className='small'>Share ride costs easily and securely with your co-riders.</p>
            </div>

            <div className='feature-card'>
              <div className='feature-icon'>⭐</div>
              <h4>Driver Ratings & Reviews</h4>
              <p className='small'>Rate drivers and see feedback to ensure a safer journey.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
