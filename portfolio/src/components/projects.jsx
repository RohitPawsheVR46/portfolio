import React from 'react'
import agencyProjectImage from '../assets/projects/agency-project.png'
import jojoBurgersImage from '../assets/projects/jojo-burgers.png'

const projects = [
    {
        name: 'Agency Project',
        category: 'Digital agency website',
        description: 'A responsive agency landing page showcasing services, client work, and the team, with an interactive contact form.',
        technologies: ['React', 'Vite', 'Tailwind CSS', 'Motion'],
        liveUrl: 'https://agency-project-gold.vercel.app/',
        repoUrl: 'https://github.com/RohitPawsheVR46/agency-project',
        image: agencyProjectImage,
        imageAlt: 'Screenshot of the Agency Project homepage',
        imageClass: 'object-cover object-top',
    },
    {
        name: "Jojo's Burger",
        category: 'Restaurant website',
        description: 'A mobile-first restaurant site with a burger menu, ordering links, location details, and a WhatsApp review form.',
        technologies: ['React', 'Vite', 'Tailwind CSS'],
        liveUrl: 'https://jojo-burgers.vercel.app/',
        repoUrl: 'https://github.com/RohitPawsheVR46/Jojo_Burgers',
        image: jojoBurgersImage,
        imageAlt: 'Screenshot of the Jojo’s Burger homepage',
        imageClass: 'object-cover object-top',
    },
]

const ProjectPreview = ({ image, imageAlt, imageClass }) => (
    <div className="h-52 overflow-hidden rounded-t-2xl bg-gray-100 dark:bg-black/20">
        <img src={image} alt={imageAlt} loading="lazy" className={`h-full w-full ${imageClass}`} />
    </div>
)

const Projects = () => (
    <section id="projects" className="scroll-mt-20 bg-gray-50 px-6 py-16 dark:bg-[#141414] md:px-20 lg:px-32 md:py-20">
        <div className="mx-auto max-w-6xl">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-[#FF6A00]">Selected work</p>
            <h2 className="mb-10 text-3xl font-bold text-gray-900 dark:text-white md:text-4xl">Projects</h2>

            <div className="grid gap-7 md:grid-cols-2">
                {projects.map((project) => (
                    <article key={project.name} className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-lg dark:border-white/10 dark:bg-white/5">
                        <ProjectPreview {...project} />
                        <div className="p-6 md:p-7">
                            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.15em] text-[#FF6A00]">{project.category}</p>
                            <h3 className="mb-3 text-2xl font-bold text-gray-900 dark:text-white">{project.name}</h3>
                            <p className="mb-5 leading-relaxed text-gray-600 dark:text-gray-300">{project.description}</p>
                            <ul className="mb-6 flex flex-wrap gap-2" aria-label={`${project.name} technologies`}>
                                {project.technologies.map((technology) => (
                                    <li key={technology} className="rounded-full bg-gray-100 px-3 py-1 text-sm text-gray-700 dark:bg-white/10 dark:text-gray-200">{technology}</li>
                                ))}
                            </ul>
                            <div className="flex flex-wrap gap-3">
                                <a href={project.liveUrl} target="_blank" rel="noreferrer" className="rounded-full bg-gradient-to-r from-[#FF6A00] to-[#FFD000] px-5 py-2.5 font-semibold text-black transition-transform hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF6A00]">Live demo <span aria-hidden="true">↗</span></a>
                                <a href={project.repoUrl} target="_blank" rel="noreferrer" className="rounded-full border border-gray-300 px-5 py-2.5 font-semibold text-gray-800 transition-colors hover:border-[#FF6A00] hover:text-[#FF6A00] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF6A00] dark:border-gray-600 dark:text-white">Source code <span aria-hidden="true">↗</span></a>
                            </div>
                        </div>
                    </article>
                ))}
            </div>
        </div>
    </section>
)

export default Projects
