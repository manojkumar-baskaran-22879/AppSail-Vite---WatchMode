import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { HashRouter, Routes, Route, Link } from 'react-router-dom'
import WelcomePage from './pages/WelcomePage'
import HelloPage from './pages/HelloPage'

function App() {

  return (
    <HashRouter>
      <div className="nav">
        <Link to="/">Welcome</Link>
        <Link to="/hello">Hello</Link>
      </div>
      <Routes>
        <Route path="/" element={<WelcomePage />} />
        <Route path="/hello" element={<HelloPage />} />
      </Routes>
    </HashRouter>
  )
}

export default App
