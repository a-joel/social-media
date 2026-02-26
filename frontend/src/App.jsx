import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Register from './components/Resgister/Register'
import Login from './components/Login/Login'

const App = () => {
  return (
    <div>
      <Routes>
        <Route path="/" element={<h1>Welcome to the MERN App</h1>} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
      </Routes>
    </div>
  )
}

export default App
