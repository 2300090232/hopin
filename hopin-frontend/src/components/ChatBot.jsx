import React, { useState, useRef, useEffect } from 'react'

export default function ChatBot(){
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState([{from:'bot', text:'Hi — I am HopBot. How can I help?'}])
  const [text, setText] = useState('')
  const boxRef = useRef()

  useEffect(()=>{ if(boxRef.current) boxRef.current.scrollTop = boxRef.current.scrollHeight },[messages,open])

  const canned = [
    {q: 'how do i book', a: 'Go to Book a Ride, enter pickup & dropoff, then click "Book Now".'},
    {q: 'payment', a: 'This demo does not process payments — integrate a payments provider in production.'},
    {q: 'cancel', a: 'To cancel a trip, open the booking and tap "Cancel". This demo stores bookings only in memory.'},
    {q: 'help', a: 'I can help with booking, signup, login, and features. Try: "how do i book" or "payment".'}
  ]

  function send(){
    if(!text.trim()) return
    const userMsg = {from:'user', text}
    setMessages(prev=>[...prev, userMsg])
    const lc = text.toLowerCase()
    const found = canned.find(c=>lc.includes(c.q))
    const reply = found ? found.a : "Sorry — I'm a demo bot. Try: 'how do i book' or 'payment'."
    setTimeout(()=> setMessages(prev=>[...prev, {from:'bot', text:reply}]), 400)
    setText('')
  }

  return (
    <>
      {!open && (
        <button className='chat-circle' onClick={()=>setOpen(true)} title='Help & support'>💬</button>
      )}

      {open && (
        <div className='chat-window' role='dialog' aria-label='chat'>
          <div className='chat-header'>
            <div>HopBot — Help</div>
            <div style={{display:'flex', gap:8}}>
              <button className='btn' onClick={()=>{setMessages([{from:'bot', text:'Hi — I am HopBot. How can I help?'}])}}>Reset</button>
              <button className='btn' onClick={()=>setOpen(false)}>Close</button>
            </div>
          </div>

          <div className='chat-messages' ref={boxRef}>
            {messages.map((m,i)=>(
              <div key={i} className={'chat-msg '+(m.from==='user'?'user':'bot')}>{m.text}</div>
            ))}
          </div>

          <div style={{display:'flex', borderTop:'1px solid rgba(255,255,255,0.04)'}}>
            <input value={text} onChange={e=>setText(e.target.value)} onKeyDown={e=>e.key==='Enter' && send()} placeholder='Ask HopBot...' style={{flex:1, padding:10, background:'transparent', color:'#e6eef8', border:'none', outline:'none'}} />
            <button className='btn btn-green' onClick={send} style={{borderRadius:0}}>Send</button>
          </div>
        </div>
      )}
    </>
  )
}
