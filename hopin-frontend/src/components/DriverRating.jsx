import React, {useState} from 'react'

export default function DriverRating(){
  const [rating, setRating] = useState(0)
  const [reviews, setReviews] = useState(()=> JSON.parse(localStorage.getItem('hopin_reviews')||'[]'))

  function submitRating(){
    if(rating===0) return alert('Please select rating.')
    const entry = {stars: rating, time: new Date().toLocaleString()}
    const updated = [entry, ...reviews]
    setReviews(updated)
    localStorage.setItem('hopin_reviews', JSON.stringify(updated))
    setRating(0)
    alert('Thanks for your feedback!')
  }

  return (
    <div style={{minHeight:'100vh', padding:28}}>
      <div className='card' style={{maxWidth:560, margin:'0 auto'}}>
        <h2 style={{marginTop:0}}>Rate Your Driver ⭐</h2>
        <div style={{display:'flex', gap:8, marginBottom:12}}>
          {[1,2,3,4,5].map(s=>(
            <span key={s} onClick={()=>setRating(s)} style={{cursor:'pointer', fontSize:28, color: rating>=s ? '#fbbf24' : '#64748b'}}>★</span>
          ))}
        </div>
        <button className='btn btn-green' onClick={submitRating}>Submit Review</button>

        <div style={{marginTop:16}}>
          <h3>Recent Reviews</h3>
          {reviews.length===0 && <p className='small'>No reviews yet.</p>}
          {reviews.map((r,i)=>(
            <div key={i} className='card' style={{marginTop:8}}>
              <div>{'★'.repeat(r.stars)} ({r.stars})</div>
              <div className='small'>{r.time}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
