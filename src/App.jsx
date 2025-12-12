import { useState } from 'react'
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from './components/Navbar'
import Home from './components/Home';
import ServicesPage from './components/ServicesPage';

function App() {

  return (
    <>
    <Navbar/>
    <Home/>
    <ServicesPage/>
    </>
  )
}

export default App
