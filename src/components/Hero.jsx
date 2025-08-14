import React from 'react'
import { Github, Linkedin, Mail } from 'lucide-react'
import { profile } from '../data/site.js'
import { motion } from 'framer-motion'

export default function Hero() {
  return (
    <section className="py-16 sm:py-24 text-center">
      <motion.h1
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-3xl sm:text-5xl font-extrabold tracking-tight"
      >
        {profile.name}
      </motion.h1>
      <p className="mt-3 text-lg sm:text-xl text-neutral-600 dark:text-neutral-300">
        Aspiring Full Stack Engineer • React • ASP.NET Core • SQL • Java (DSA)
      </p>
      <div className="mt-6 flex items-center justify-center gap-4">
        <a href={profile.github} target="_blank" className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-neutral-300 dark:border-neutral-700 hover:bg-neutral-100 dark:hover:bg-neutral-900">
          <Github className="w-4 h-4" /> GitHub
        </a>
        <a href={profile.linkedin} target="_blank" className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-neutral-300 dark:border-neutral-700 hover:bg-neutral-100 dark:hover:bg-neutral-900">
          <Linkedin className="w-4 h-4" /> LinkedIn
        </a>
        <a href={`mailto:${profile.email}`} className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-neutral-300 dark:border-neutral-700 hover:bg-neutral-100 dark:hover:bg-neutral-900">
          <Mail className="w-4 h-4" /> Contact
        </a>
      </div>
      <div className="mt-8 text-sm text-neutral-500">
        Bhubaneswar • India
      </div>
    </section>
  )
}
