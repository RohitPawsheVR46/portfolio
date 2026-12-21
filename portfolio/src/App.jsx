import React, { useEffect, useRef, useState } from 'react'
import Navbar from './components/navbar'
import Hero from './components/hero';
import Skills from './components/skills';
import Projects from './components/projects';
import About from './components/about';
import Contact from './components/contact';
import Footer from './components/footer';

const App = () => {
  const outerCircle = useRef(null)
  const innerCircle = useRef(null)

  const outerPos = useRef({x:0, y:0})
  const innerPos = useRef({x:0, y:0})

  function handlemousemove(e){
    innerPos.current.x = e.clientX;
    innerPos.current.y = e.clientY
  }

  useEffect(() => {

    let animationID;

    window.addEventListener('mousemove', handlemousemove);

    //LERP
    const animate = ()=>{
      outerPos.current.x += (innerPos.current.x - outerPos.current.x) * 0.1
      outerPos.current.y += (innerPos.current.y - outerPos.current.y) * 0.1

      if(outerCircle.current && innerCircle.current){
          outerCircle.current.style.transform = `translate3d(${outerPos.current.x - 20}px , ${outerPos.current.y - 20}px , 0)`
          innerCircle.current.style.transform = `translate3d(${innerPos.current.x -6}px , ${innerPos.current.y - 6}px , 0)`
      }
      animationID = requestAnimationFrame(animate)

    }

    animate()

    return()=>{
      window.removeEventListener('mousemove' , handlemousemove)

      cancelAnimationFrame(animationID)
    }

  }, [])
  const [theme, setTheme] = useState(localStorage.getItem('theme') ? localStorage.getItem('theme') : 'light');
  return (
    <div className='dark:text-white overflow-x-clip'>
      <Navbar theme={theme} setTheme={setTheme} />
      <Hero />
      <Skills />
      <Projects />
      <About />
      <Contact />
      <Footer />
      <div ref={outerCircle} className='h-10 fixed top-0 left-0 w-10 rounded-full border pointer-events-none border-[#FF6B5E] z-[9999]'></div>
      <div ref={innerCircle} className='h-3 w-3 fixed top-0 left-0 rounded-full bg-[#FF6B5E] z-[9999] pointer-events-none'></div>

    </div>
  )
}

export default App
