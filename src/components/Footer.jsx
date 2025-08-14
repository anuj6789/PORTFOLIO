import React from 'react'
import { profile } from '../data/site.js'

export default function Footer() {
  return (
    <footer className="mt-12 border-t border-neutral-200 dark:border-neutral-800">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <span className="text-sm">&copy; {new Date().getFullYear()} {profile.name}</span>
        <a className="text-sm underline underline-offset-4" href="/resume.pdf" target="_blank">Resume</a>
      </div>
    </footer>
  )
}
