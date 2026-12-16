import React, { useState } from 'react'
import Navbar from './components/navbar'

const App = () => {
  const [theme,setTheme] = useState(localStorage.getItem('theme') ? localStorage.getItem('theme') : 'light');
  return (
    <div className='dark:text-white'>
      <Navbar theme={theme} setTheme={setTheme} />
    </div>
  )
}

export default App
