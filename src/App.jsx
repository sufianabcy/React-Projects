import React from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import Login from './pages/Login'
import Home from './pages/Home'

function Both() {
  return (
    <div style={{ display: 'grid', gap: 16 }}>
      <Home />
      <Login />
    </div>
  )
}

export default function App() {
  return (
    <div className="app">
      <nav style={{ marginBottom: 16 }}>
        <Link to="/">Home</Link> | <Link to="/login">Login</Link> |{' '}
        <Link to="/home-only">Home only</Link> | <Link to="/both">Both</Link>
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/home-only" element={<Home />} />
        <Route path="/both" element={<Both />} />
      </Routes>
    </div>
  )
}
