import React from 'react'
import Section from './Section.jsx'
import ProjectCard from './ProjectCard.jsx'
import { projects } from '../data/site.js'

export default function Projects() {
  return (
    <Section id="projects" title="Projects">
      <div className="grid gap-5 sm:grid-cols-2">
        {projects.map(p => <ProjectCard key={p.title} project={p} />)}
      </div>
    </Section>
  )
}
