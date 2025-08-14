import React from 'react'
import { Github, ExternalLink } from 'lucide-react'

export default function ProjectCard({ project }) {
  return (
    <div className="rounded-2xl border border-neutral-200 dark:border-neutral-800 p-5 hover:shadow-lg transition">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="font-semibold text-lg">{project.title}</h3>
          <p className="text-sm text-neutral-600 dark:text-neutral-300 mt-1">{project.description}</p>
        </div>
        {project.year && <span className="text-xs text-neutral-500">{project.year}</span>}
      </div>
      {project.tech && (
        <div className="mt-3 flex flex-wrap gap-2">
          {project.tech.map(t => (
            <span key={t} className="text-xs rounded-full border border-neutral-300 dark:border-neutral-700 px-2 py-1">{t}</span>
          ))}
        </div>
      )}
      <div className="mt-4 flex items-center gap-3">
        {project.repo && (
          <a className="inline-flex items-center gap-2 text-sm underline underline-offset-4" href={project.repo} target="_blank">
            <Github className="w-4 h-4" /> Code
          </a>
        )}
        {project.demo && (
          <a className="inline-flex items-center gap-2 text-sm underline underline-offset-4" href={project.demo} target="_blank">
            <ExternalLink className="w-4 h-4" /> Live
          </a>
        )}
      </div>
    </div>
  )
}
