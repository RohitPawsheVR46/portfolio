import React, { useEffect, useState } from 'react'
import Themetoglebtn from './Themetoglebtn'
import Images from '../assets/assets.js'

const navbar = ({ theme, setTheme }) => {
    const [openSidebar, setOpenSidebar] = useState(false)

    useEffect(() => {
        const savedTheme = localStorage.getItem('theme')

        if (savedTheme) {
            setTheme(savedTheme)
        }
        else {
            const defaultBrowserMode = window.matchMedia(
                '(prefers-color-scheme: dark)'
            ).matches

            setTheme(defaultBrowserMode ? 'dark' : 'light')
        }
    }, [])

    useEffect(() => {
        if (theme === 'dark') {
            document.documentElement.classList.add('dark');
        }
        else {
            document.documentElement.classList.remove('dark');
        }
        localStorage.setItem('theme', theme)
    }, [theme])

    return (
        <div
            className='sticky top-0 z-50 dark:bg-[#141414]/80 bg-white/70 backdrop-blur-md flex w-full justify-between items-center h-16 px-4 sm:px-6'>
            <img src={Images.uzumaki_logo} alt="Uzumaki logo" className='h-12 w-auto' />

            <div className={`flex items-center gap-7 text-lg max-sm:fixed max-sm:inset-y-0 max-sm:right-0 max-sm:z-50 max-sm:w-64 max-sm:flex-col max-sm:gap-0 max-sm:bg-[#141414] max-sm:px-6 max-sm:pt-20 max-sm:text-white max-sm:shadow-xl max-sm:transition-transform max-sm:duration-300 max-sm:h-screen ${openSidebar ? 'max-sm:visible max-sm:translate-x-0' : 'max-sm:invisible max-sm:translate-x-full'}`}
            >
                <img src={Images.close_icon} className='sm:hidden max-sm:absolute max-sm:top-4 max-sm:right-4 h-8 w-8 cursor-pointer' onClick={()=>{
                    setOpenSidebar(false)
                }} alt="" />
                <a className='max-sm:w-full max-sm:border-b max-sm:border-white/15 max-sm:py-4 transition-colors duration-200 hover:text-[#FF6A00] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF6A00]' href="#home">Home</a>
                <a className='max-sm:w-full max-sm:border-b max-sm:border-white/15 max-sm:py-4 transition-colors duration-200 hover:text-[#FF6A00] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF6A00]' href="#skills" onClick={() => setOpenSidebar(false)}>Skills</a>
                <a className='max-sm:w-full max-sm:border-b max-sm:border-white/15 max-sm:py-4 transition-colors duration-200 hover:text-[#FF6A00] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF6A00]' href="#projects" onClick={() => setOpenSidebar(false)}>Projects</a>
                <a className='max-sm:w-full max-sm:border-b max-sm:border-white/15 max-sm:py-4 transition-colors duration-200 hover:text-[#FF6A00] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF6A00]' href="#about" onClick={() => setOpenSidebar(false)}>About me</a>
                <a className='max-sm:w-full max-sm:border-b max-sm:border-white/15 max-sm:py-4 transition-colors duration-200 hover:text-[#FF6A00] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF6A00]' href="#contact" onClick={() => setOpenSidebar(false)}>Contact me</a>


            </div>
            <div className='flex gap-7'>
                <Themetoglebtn theme={theme} setTheme={setTheme} />
                <img src={theme === 'dark' ? Images.menu_icon_dark : Images.menu_icon} className='h-8 w-8 cursor-pointer sm:hidden' onClick={() => {
                    setOpenSidebar(true)
                }} alt="" />
                <a href="#contact" className='bg-gradient-to-r from-[#FF6A00] to-[#FFD000] text-black font-semibold p-2 rounded-2xl px-5 transition-transform hover:scale-95 max-sm:hidden'>Lets talk</a>
            </div>

        </div>
    )
}

export default navbar




