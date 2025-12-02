import { useState } from 'react'
import './App.css'
import Header from './components/Header'
import Login from './components/Login'
import Register from './components/Register'
import Home from './components/Home'
import Discover from './components/Discover'

function App() {
  const [currentPage, setCurrentPage] = useState<'home' | 'login' | 'register' | 'discover'>('home')

  return (
    <>
      <Header
        currentPage={currentPage === 'login' ? 'login' : currentPage === 'register' ? 'register' : undefined}
        onNavigateToLogin={() => setCurrentPage('login')}
        onNavigateToRegister={() => setCurrentPage('register')}
        onNavigateToHome={() => setCurrentPage('home')}
        onNavigateToDiscover={() => setCurrentPage('discover')}
      />

      <main>
        {currentPage === 'home' && <Home />}
        {currentPage === 'discover' && <Discover />}
        {currentPage === 'login' && <Login onNavigateToRegister={() => setCurrentPage('register')} />}
        {currentPage === 'register' && <Register onNavigateToLogin={() => setCurrentPage('login')} />}
      </main>
    </>
  )
}

export default App
