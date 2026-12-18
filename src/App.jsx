import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import {Routes,Route,Navigate,BrowserRouter } from "react-router-dom"
import './App.css'
import Register from "./pages/Register";
import Login from "./pages/Login";
import Dashboard from './pages/Dashboard';
import ProtectedRoute from './components/ProtectedRoute';


function App() {


  return (
      <BrowserRouter>
          <Routes>
              <Route path="/" element={<Navigate to="/register" />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/dashboard" element={<ProtectedRoute><Dashboard/></ProtectedRoute>} />
              
          </Routes>
      </BrowserRouter>
  )
}

export default App
