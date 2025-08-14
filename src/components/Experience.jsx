import React from 'react'
import Section from './Section.jsx'

const items = [
  {
    org: 'Cognizant Digital Nurture 4.0 — .NET Full Stack Engineer Track',
    time: 'June–August',
    detail: 'Intensive .NET Full Stack development: C#, ASP.NET Core, React, EF Core, SQL.'
  },
  {
    org: 'PwC CTDP 3.0 — Salesforce',
    time: 'July 2025',
    detail: 'Training in Salesforce platform fundamentals and application development.'
  },
  {
    org: 'CodeClause — Web Development Intern',
    time: '—',
    detail: 'Built user-centric web apps, including a dynamic weather app with real-time data.'
  },
  {
    org: 'AICTE — AI/ML Intern',
    time: '—',
    detail: 'Worked on ML projects using Python and contributed to AI/ML solutions.'
  },
]

export default function Experience() {
  return (
    <Section id="experience" title="Training & Internships">
      <div className="grid gap-4">
        {items.map((it, i) => (
          <div key={i} className="rounded-2xl border border-neutral-200 dark:border-neutral-800 p-5">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold">{it.org}</h3>
              <span className="text-xs text-neutral-500">{it.time}</span>
            </div>
            <p className="text-sm text-neutral-600 dark:text-neutral-300 mt-1">{it.detail}</p>
          </div>
        ))}
      </div>
    </Section>
  )
}
