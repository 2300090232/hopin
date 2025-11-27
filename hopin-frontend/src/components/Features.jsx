import React from 'react'

export default function Features(){
  const features = [
    {icon:'📍', title:'Save Favorite Locations', desc:'Easily choose saved home, work, or frequent routes when booking.'},
    {icon:'💰', title:'Estimated Fare Preview', desc:'View fare estimates instantly before you confirm your ride.'},
    {icon:'🤝', title:'Split Fare with Friends', desc:'Share ride costs easily and securely with your co-riders.'},
    {icon:'⭐', title:'Driver Ratings & Reviews', desc:'Rate drivers and see feedback to ensure a safer journey.'},
  ]

  return (
    <div style={{minHeight:'100vh', padding:28}}>
      <div className='card'>
        <h2 style={{marginTop:0}}>HopIN Features</h2>
        <div style={{display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(220px,1fr))', gap:16}}>
          {features.map((f,i)=>(
            <div key={i} className='feature-card'>
              <div style={{fontSize:28}}>{f.icon}</div>
              <h4>{f.title}</h4>
              <p className='small'>{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
