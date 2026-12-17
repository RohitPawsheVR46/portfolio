import React, { useState } from 'react'
import Navbar from './components/navbar'
import Hero from './components/hero';
import Skills from './components/skills';
import Projects from './components/projects';
import About from './components/about';

const App = () => {
  const [theme,setTheme] = useState(localStorage.getItem('theme') ? localStorage.getItem('theme') : 'light');
  return (
    <div className='dark:text-white'>
      <Navbar theme={theme} setTheme={setTheme} />
      <Hero/>
      <Skills />
      <Projects />
      <About />
    </div>
  )
}

export default App
