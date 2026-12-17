import React, { useState } from 'react'
import Navbar from './components/navbar'
import Hero from './components/hero';
import Skills from './components/skills';
import Projects from './components/projects';
import About from './components/about';
import Contact from './components/contact';
import Footer from './components/footer';

const App = () => {
  const [theme,setTheme] = useState(localStorage.getItem('theme') ? localStorage.getItem('theme') : 'light');
  return (
    <div className='dark:text-white overflow-x-clip'>
      <Navbar theme={theme} setTheme={setTheme} />
      <Hero/>
      <Skills />
      <Projects />
      <About />
      <Contact />
      <Footer />
    </div>
  )
}

export default App
