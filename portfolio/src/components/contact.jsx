import React, { useState } from 'react'

const emailAddress = 'rohitpawshevr46@gmail.com'
const web3FormsAccessKey = 'e91a4bb2-67be-4192-83f5-1df68fbd03f1'

const Contact = () => {
    const [status, setStatus] = useState({ type: 'idle', message: '' })

    const handleSubmit = async (event) => {
        event.preventDefault()

        const form = event.currentTarget
        const formData = new FormData(form)
        formData.append('access_key', web3FormsAccessKey)
        formData.append('subject', `Portfolio message from ${formData.get('name')}`)
        formData.append('from_name', 'Rohit’s Portfolio')
        setStatus({ type: 'loading', message: 'Sending your message…' })

        try {
            const response = await fetch('https://api.web3forms.com/submit', {
                method: 'POST',
                body: formData,
            })
            const data = await response.json()

            if (!response.ok || !data.success) {
                throw new Error(data.message || data.body?.message || 'Your message could not be sent. Please try again.')
            }

            form.reset()
            setStatus({ type: 'success', message: 'Thanks! Your message has been sent.' })
        } catch (error) {
            setStatus({
                type: 'error',
                message: error instanceof Error ? error.message : 'Something went wrong. Please try again.',
            })
        }
    }

    return (
        <section id="contact" className="scroll-mt-20 bg-gray-50 px-6 py-16 dark:bg-[#141414] md:px-20 lg:px-32 md:py-20">
            <div className="mx-auto max-w-6xl">
                <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-[#FF6A00]">Get in touch</p>
                <h2 className="mb-10 text-3xl font-bold text-gray-900 dark:text-white md:text-4xl">Contact Me</h2>

                <div className="grid gap-8 md:grid-cols-[0.8fr_1.2fr] md:gap-12">
                    <div className="rounded-3xl bg-[#141414] p-7 text-white md:p-9">
                        <h3 className="mb-3 text-2xl font-bold">Let’s talk</h3>
                        <p className="mb-8 leading-relaxed text-gray-300">Have a project idea, opportunity, or question? Send me a message and I’ll get back to you.</p>
                        <a href={`mailto:${emailAddress}`} className="break-all font-semibold text-[#FFD000] transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FFD000]">{emailAddress}</a>

                        <div className="mt-8 flex flex-wrap gap-3">
                            <a href="https://github.com/RohitPawsheVR46" target="_blank" rel="noreferrer" className="rounded-full border border-white/20 px-4 py-2 text-sm font-semibold transition-colors hover:border-[#FFD000] hover:text-[#FFD000] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FFD000]">GitHub ↗</a>
                            <a href="https://www.linkedin.com/in/rohit-pawshe-601309392/" target="_blank" rel="noreferrer" className="rounded-full border border-white/20 px-4 py-2 text-sm font-semibold transition-colors hover:border-[#FFD000] hover:text-[#FFD000] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FFD000]">LinkedIn ↗</a>
                        </div>
                    </div>

                    <form onSubmit={handleSubmit} className="rounded-3xl border border-gray-200 bg-white p-7 shadow-sm dark:border-white/10 dark:bg-white/5 md:p-9">
                        <input type="checkbox" name="botcheck" className="hidden" tabIndex="-1" autoComplete="off" aria-hidden="true" />
                        <div className="grid gap-5 sm:grid-cols-2">
                            <label className="flex flex-col gap-2 text-sm font-semibold text-gray-700 dark:text-gray-200">
                                Your name
                                <input name="name" type="text" autoComplete="name" required className="rounded-xl border border-gray-300 bg-white px-4 py-3 font-normal text-gray-900 outline-none transition focus:border-[#FF6A00] focus:ring-2 focus:ring-[#FF6A00]/20 dark:border-gray-600 dark:bg-[#141414] dark:text-white" />
                            </label>
                            <label className="flex flex-col gap-2 text-sm font-semibold text-gray-700 dark:text-gray-200">
                                Your email
                                <input name="email" type="email" autoComplete="email" required className="rounded-xl border border-gray-300 bg-white px-4 py-3 font-normal text-gray-900 outline-none transition focus:border-[#FF6A00] focus:ring-2 focus:ring-[#FF6A00]/20 dark:border-gray-600 dark:bg-[#141414] dark:text-white" />
                            </label>
                        </div>
                        <label className="mt-5 flex flex-col gap-2 text-sm font-semibold text-gray-700 dark:text-gray-200">
                            Message
                            <textarea name="message" rows="5" required className="resize-y rounded-xl border border-gray-300 bg-white px-4 py-3 font-normal text-gray-900 outline-none transition focus:border-[#FF6A00] focus:ring-2 focus:ring-[#FF6A00]/20 dark:border-gray-600 dark:bg-[#141414] dark:text-white" />
                        </label>
                        <button type="submit" disabled={status.type === 'loading'} className="mt-6 rounded-full bg-gradient-to-r from-[#FF6A00] to-[#FFD000] px-6 py-3 font-semibold text-black transition-transform hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF6A00] disabled:cursor-wait disabled:opacity-60">
                            {status.type === 'loading' ? 'Sending…' : 'Send message'} <span aria-hidden="true">↗</span>
                        </button>
                        <p role={status.type === 'error' ? 'alert' : 'status'} aria-live="polite" className={`mt-3 text-sm ${status.type === 'success' ? 'text-green-700 dark:text-green-400' : status.type === 'error' ? 'text-red-600 dark:text-red-400' : 'text-gray-500 dark:text-gray-400'}`}>
                            {status.message || 'Your message will be sent securely through Web3Forms.'}
                        </p>
                    </form>
                </div>
            </div>
        </section>
    )
}

export default Contact
