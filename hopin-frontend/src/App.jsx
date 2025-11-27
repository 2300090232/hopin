import React from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import Welcome from './pages/Welcome'
import Signup from './pages/Signup'
import Login from './pages/Login'
import BookRide from './pages/BookRide'
import Features from './components/Features'
import DriverRating from './components/DriverRating'
import ChatBot from './components/ChatBot'

export default function App(){
  return (
    <div className='app'>
      <nav className='nav'>
        <div className='brand'>🚘 <strong>HopIN</strong></div>
        <div className='nav-links'>
          <Link to='/'>Home</Link>
          <Link to='/features'>Features</Link>
          <Link to='/book'>Book a Ride</Link>
          <Link to='/signup'>Sign up</Link>
          <Link to='/login'>Login</Link>
        </div>
      </nav>

      <main className='container'>
        <Routes>
          <Route path='/' element={<Welcome/>} />
          <Route path='/signup' element={<Signup/>} />
          <Route path='/login' element={<Login/>} />
          <Route path='/book' element={<BookRide/>} />
          <Route path='/features' element={<Features/>} />
          <Route path='/ratings' element={<DriverRating/>} />
        </Routes>
      </main>

      <ChatBot />
      <footer className='footer'>© {new Date().getFullYear()} HopIN — Made with ❤️</footer>
    </div>
  )
}
