import React from 'react'

const Footer = () => (
    <footer className="bg-[#101010] px-6 py-10 text-white md:px-20 lg:px-32">
        <div className="mx-auto max-w-6xl">
            <div className="flex flex-col gap-8 border-b border-white/10 pb-8 md:flex-row md:items-center md:justify-between">
                <div>
                    <a href="#home" className="text-xl font-bold transition-colors hover:text-[#FFD000]">Rohit Pawshe</a>
                    <p className="mt-2 text-sm text-gray-400">Computer Engineering student · Web developer</p>
                </div>

                <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-6 gap-y-3 text-sm text-gray-300">
                    <a href="#home" className="transition-colors hover:text-[#FFD000]">Home</a>
                    <a href="#skills" className="transition-colors hover:text-[#FFD000]">Skills</a>
                    <a href="#projects" className="transition-colors hover:text-[#FFD000]">Projects</a>
                    <a href="#about" className="transition-colors hover:text-[#FFD000]">About me</a>
                    <a href="#contact" className="transition-colors hover:text-[#FFD000]">Contact</a>
                </nav>

                <div className="flex items-center gap-4 text-sm">
                    <a href="https://github.com/RohitPawsheVR46" target="_blank" rel="noreferrer" className="text-gray-300 transition-colors hover:text-[#FFD000]">GitHub ↗</a>
                    <a href="https://www.linkedin.com/in/rohit-pawshe-601309392/" target="_blank" rel="noreferrer" className="text-gray-300 transition-colors hover:text-[#FFD000]">LinkedIn ↗</a>
                    <a href="mailto:rohitpawshevr46@gmail.com" className="text-gray-300 transition-colors hover:text-[#FFD000]">Email ↗</a>
                </div>
            </div>

            <div className="flex flex-col gap-3 pt-6 text-sm text-gray-500 sm:flex-row sm:items-center sm:justify-between">
                <p>© {new Date().getFullYear()} Rohit Pawshe. All rights reserved.</p>
                <a href="#home" className="w-fit transition-colors hover:text-[#FFD000]">Back to top ↑</a>
            </div>
        </div>
    </footer>
)

export default Footer
