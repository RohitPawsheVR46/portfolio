import React from 'react'
import Images from '../assets/assets'

const Hero = () => {
    return (
        <div id='home' className='dark:bg-[#141414] bg-gray-50 text-white md:min-h-[90vh] flex flex-col-reverse md:flex-row justify-center md:justify-between px-8 md:px-20 lg:px-32 items-center gap-8 md:gap-10 py-6 md:py-10'>

            <div className="flex flex-col items-start gap-5">

                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-gray-600 dark:text-gray-400">
                    Frontend Developer
                </p>

                <h1 className="text-5xl md:text-7xl font-bold tracking-tight bg-gradient-to-r from-[#FF6A00] to-[#FFD000] bg-clip-text text-transparent">
                    Hi, I'm Rohit
                </h1>

                <p className="text-gray-800 text-base md:text-lg leading-relaxed max-w-xl dark:text-gray-300">
                    I build thoughtful, responsive web experiences that turn ideas into useful, intuitive products.
                </p>

                <div className="mt-2 flex flex-wrap gap-4">
                    <a href="#projects" className="rounded-full bg-gradient-to-r from-[#FF6A00] to-[#FFD000] px-6 py-3 font-semibold text-black transition-transform hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF6A00]">
                        View projects
                    </a>
                    <a href="#contact" className="rounded-full border border-gray-400 px-6 py-3 font-semibold text-gray-900 transition-colors hover:border-[#FF6A00] hover:text-[#FF6A00] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF6A00] dark:border-gray-600 dark:text-white">
                        Contact me
                    </a>
                </div>

            </div>

            <div>
                <img
                    src={Images.hero3}
                    className='aspect-square h-[70vw] w-[70vw] max-h-[50vh] max-w-[50vh] shrink-0 rounded-full object-cover object-center border-4 border-[#FF6A00]/30 shadow-2xl'
                    alt="Rohit"
                />
            </div>

        </div>
    )
}

export default Hero







