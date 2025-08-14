import React from 'react'
import Section from './Section.jsx'
import { profile } from '../data/site.js'

export default function Contact() {
  return (
    <Section id="contact" title="Contact">
      <div className="rounded-2xl border border-neutral-200 dark:border-neutral-800 p-6">
        <p className="text-neutral-600 dark:text-neutral-300">
          Want to collaborate or discuss an opportunity? Drop a message—I'll get back within a day.
        </p>
        <form action={`mailto:${profile.email}`} method="post" encType="text/plain" className="mt-4 grid gap-3 sm:grid-cols-2">
          <input name="name" placeholder="Your name" className="rounded-xl border border-neutral-300 dark:border-neutral-700 bg-transparent px-3 py-2" required />
          <input type="email" name="email" placeholder="Your email" className="rounded-xl border border-neutral-300 dark:border-neutral-700 bg-transparent px-3 py-2" required />
          <textarea name="message" placeholder="Your message" className="sm:col-span-2 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-transparent px-3 py-2 h-28" required></textarea>
          <button className="sm:col-span-2 justify-self-start inline-flex items-center gap-2 rounded-xl px-4 py-2 border border-neutral-300 dark:border-neutral-700 hover:bg-neutral-100 dark:hover:bg-neutral-900">
            Send
          </button>
        </form>
      </div>
    </Section>
  )
}
