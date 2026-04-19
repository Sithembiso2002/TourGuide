import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './Components/Navbar/Navbar'
import Index from './Components/Index/Index'
function App() {
  return (
    <>
    <BrowserRouter>
      <Navbar/>

      <Routes>
        <Route path="/" element={<Index/>}/>
      </Routes>

      </BrowserRouter>
    </>
  )
}

export default App
