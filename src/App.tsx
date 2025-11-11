import { useState } from 'react'
import './App.css'
import Login from './components/Login'
import Register from './components/Register'

function App() {
  const [currentPage, setCurrentPage] = useState<'login' | 'register'>('login')

  return (
    <>
      {currentPage === 'login' ? (
        <Login onNavigateToRegister={() => setCurrentPage('register')} />
      ) : (
        <Register onNavigateToLogin={() => setCurrentPage('login')} />
      )}
    </>
  )
}

export default App
