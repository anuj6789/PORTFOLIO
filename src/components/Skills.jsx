import React from 'react'
import Section from './Section.jsx'

const groups = [
  {
    title: 'Languages',
    items: ['C', 'C#', 'Java', 'Python', 'SQL']
  },
  {
    title: 'Frameworks & Libraries',
    items: ['React', 'ASP.NET Core', 'Entity Framework Core', 'Web API', 'Node.js']
  },
  {
    title: 'Databases & Tools',
    items: ['SQL Server', 'MySQL', 'Git', 'Postman', 'Visual Studio', 'IntelliJ IDEA', 'Vercel']
  }
]

export default function Skills() {
  return (
    <Section id="skills" title="Skills">
      <div className="grid sm:grid-cols-3 gap-4">
        {groups.map(g => (
          <div key={g.title} className="rounded-2xl border border-neutral-200 dark:border-neutral-800 p-5">
            <h3 className="font-semibold mb-2">{g.title}</h3>
            <ul className="text-sm text-neutral-600 dark:text-neutral-300">
              {g.items.map(it => <li key={it} className="leading-7">• {it}</li>)}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  )
}
