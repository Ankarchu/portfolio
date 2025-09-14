import { useState } from 'react'
import React from 'react'
import Navbar from './Components/Navbar'
import Hero from './Components/Hero'
import Cards from './Components/Cards'
import Skills from './Components/skills'
import Project from './Components/project'
import About from './Components/About'
import ContactForm from './Components/Contact'
import Footer from './Components/Footer'

import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Navbar/>
      <Hero/>
      <Cards/>
      <About/>
      <Skills/>
      <Project/>
      <ContactForm/>
      <Footer/>
    </>
  )
}

export default App
