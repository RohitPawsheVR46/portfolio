import React from 'react'

const skills = [
    { name: 'HTML', icon: 'html5/html5-original.svg' },
    { name: 'CSS', icon: 'css3/css3-original.svg' },
    { name: 'Tailwind CSS', icon: 'tailwindcss/tailwindcss-original.svg' },
    { name: 'JavaScript', icon: 'javascript/javascript-original.svg' },
    { name: 'React', icon: 'react/react-original.svg' },
    { name: 'C', icon: 'c/c-original.svg' },
    { name: 'Java', icon: 'java/java-original.svg' },
    { name: 'MySQL', icon: 'mysql/mysql-original.svg' },
    { name: 'DSA', icon: null },
    { name: 'Git', icon: 'git/git-original.svg' },
    { name: 'GitHub', icon: 'github/github-original.svg' },
]

const Skills = () => (
    <section id="skills" className="scroll-mt-20 bg-gray-50 px-6 py-16 dark:bg-[#141414] md:px-20 lg:px-32 md:py-20">
        <div className="mx-auto max-w-6xl">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-[#FF6A00]">What I work with</p>
            <h2 className="mb-10 text-3xl font-bold text-gray-900 dark:text-white md:text-4xl">Skills</h2>

            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-5">
                {skills.map(({ name, icon }) => (
                    <div key={name} className="flex min-h-36 flex-col items-center justify-center gap-4 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition duration-200 hover:-translate-y-1 hover:border-[#FF6A00]/50 hover:shadow-md dark:border-white/10 dark:bg-white/5">
                        {icon ? (
                            <img
                                src={`https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons/${icon}`}
                                alt={`${name} logo`}
                                className="h-12 w-12 object-contain"
                                loading="lazy"
                            />
                        ) : (
                            <svg viewBox="0 0 48 48" role="img" aria-label="Data structures and algorithms icon" className="h-12 w-12 fill-none stroke-[#FF6A00] stroke-[2.5]">
                                <path d="M24 7v9m0 0L12 25m12-9 12 9M12 25v11m24-11v11M24 16v20" strokeLinecap="round" strokeLinejoin="round" />
                                <circle cx="24" cy="7" r="4" className="fill-[#FF6A00]" />
                                <circle cx="12" cy="25" r="4" className="fill-white dark:fill-[#141414]" />
                                <circle cx="36" cy="25" r="4" className="fill-white dark:fill-[#141414]" />
                                <circle cx="12" cy="38" r="4" className="fill-white dark:fill-[#141414]" />
                                <circle cx="24" cy="38" r="4" className="fill-white dark:fill-[#141414]" />
                                <circle cx="36" cy="38" r="4" className="fill-white dark:fill-[#141414]" />
                            </svg>
                        )}
                        <span className="font-semibold text-gray-800 dark:text-gray-100">{name}</span>
                    </div>
                ))}
            </div>
        </div>
    </section>
)

export default Skills
