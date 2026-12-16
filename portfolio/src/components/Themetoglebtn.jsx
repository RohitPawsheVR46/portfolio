import React from 'react'
import Images from '../assets/assets.js'

const Themetoglebtn = ({ theme, setTheme }) => {
  function changeTheme(){
    setTheme(theme === 'dark' ? 'light' : 'dark');
  }
  return (
    <>
      {theme === 'dark' ? (
        <img src={Images.sun_icon} alt="Switch to light theme" onClick={changeTheme}
        className='border-2 border-gray-400 rounded-full p-1.5 '/>
      ) : (
        <img src={Images.moon_icon} alt="Switch to dark theme" onClick={changeTheme}
        className='border-2 border-gray-700 rounded-full p-1.5 '/>
      )}
    </>
  )
}

export default Themetoglebtn
