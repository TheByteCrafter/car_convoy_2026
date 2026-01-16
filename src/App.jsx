import { useState } from 'react'
import './App.css'
import LandingPage from './Pages/LandingPage'
import { BrowserRouter, Routes, Route } from 'react-router'

function App() {
  const [count, setCount] = useState(0)

  return (

    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />

      </Routes>
    </BrowserRouter>
  )
}

export default App
