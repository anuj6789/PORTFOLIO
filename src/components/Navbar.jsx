import React from 'react'
import ThemeToggle from './ThemeToggle.jsx'

const links = [
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '#experience', label: 'Experience' },
  { href: '#contact', label: 'Contact' },
]

export default function Navbar() {
  const [open, setOpen] = React.useState(false)
  return (
    <header className="sticky top-0 z-40 backdrop-blur bg-white/70 dark:bg-neutral-950/60 border-b border-neutral-200 dark:border-neutral-800">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <a href="#" className="font-bold tracking-tight">Anuj Kumar</a>
        <nav className="hidden md:flex items-center gap-6">
          {links.map(l => (
            <a key={l.href} href={l.href} className="text-sm hover:underline underline-offset-4">{l.label}</a>
          ))}
          <ThemeToggle />
        </nav>
        <button className="md:hidden rounded-lg p-2 border border-neutral-300 dark:border-neutral-700" onClick={() => setOpen(v => !v)} aria-label="Menu">
          ☰
        </button>
      </div>
      {open && (
        <div className="md:hidden border-t border-neutral-200 dark:border-neutral-800 px-4 pb-4">
          <div className="flex flex-col gap-3 pt-3">
            {links.map(l => (
              <a key={l.href} href={l.href} className="text-sm" onClick={() => setOpen(false)}>{l.label}</a>
            ))}
            <ThemeToggle />
          </div>
        </div>
      )}
    </header>
  )
}
