import React from 'react'

const About = () => (
    <section id="about" className="scroll-mt-20 bg-white px-6 py-16 dark:bg-[#141414] md:px-20 lg:px-32 md:py-20">
        <div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-[0.8fr_1.2fr] md:gap-16">
            <div>
                <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-[#FF6A00]">A little about me</p>
                <h2 className="text-3xl font-bold text-gray-900 dark:text-white md:text-4xl">About Me</h2>
            </div>

            <div className="rounded-3xl border border-gray-200 bg-gray-50 p-7 transition duration-200 hover:-translate-y-1 hover:border-[#FF6A00]/50 hover:shadow-lg dark:border-white/10 dark:bg-white/5 md:p-10">
                <h3 className="mb-4 text-2xl font-bold text-gray-900 dark:text-white">Hi, I’m Rohit Hanuman Pawshe.</h3>
                <p className="leading-relaxed text-gray-700 dark:text-gray-300">
                    I’m currently in my third year of a Bachelor of Engineering in Computer Engineering at the University of Mumbai. I completed my high school studies at B.K. Birla College, and I’m building my skills through hands-on work in web development and software projects.
                </p>
                
            </div>
        </div>
    </section>
)

export default About
