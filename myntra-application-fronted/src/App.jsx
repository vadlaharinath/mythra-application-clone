import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Login from './Components/Login/Login'
import Navbar from './Components/Navbar/Navbar'
import SignUp from './Components/SignUp/SignUp.jsx'


function App() {

  return (
    <>
    <Routes>
        <Route path="/" element={<Login/>} />
        <Route path="/login" element={<Login/>} />
        <Route path="/navbar" element={<Navbar/>} />
        <Route path="/signup" element={<SignUp/>} />
        
    </Routes>
        
    </>
  )
}

export default App
