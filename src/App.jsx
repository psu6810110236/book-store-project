import './App.css'
import { useState, useEffect } from 'react';
import { Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import axios from 'axios';
import LoginScreen from './LoginScreen';
import BookScreen from './BookScreen';

axios.defaults.baseURL = "http://localhost:3000"

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const navigate = useNavigate()

  useEffect(() => {
    const token = localStorage.getItem('token')
    if (token) {
      axios.defaults.headers.common = { 'Authorization': `bearer ${token}` }
      setIsAuthenticated(true)
      navigate('/book')
    }
  }, [])

  const handleLoginSuccess = (token) => {
    localStorage.setItem('token', token)
    setIsAuthenticated(true)
    navigate('/book')
  }

  const handleLogout = () => {
    localStorage.removeItem('token')
    setIsAuthenticated(false)
    navigate('/')
  }

  return (
    <Routes>
      <Route path="/" element={<LoginScreen onLoginSuccess={handleLoginSuccess} />} />
      <Route 
        path="/book" 
        element={
          isAuthenticated ? 
          <BookScreen onLogout={handleLogout} /> : 
          <Navigate to="/" />
        } 
      />
    </Routes>
  )
}

export default App