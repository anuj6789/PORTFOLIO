import React from 'react'
import Section from './Section.jsx'

export default function About() {
  return (
    <Section id="about" title="About">
      <div className="grid gap-6 sm:grid-cols-2">
        <p className="leading-relaxed">
          I’m a 3rd-year Computer Science student at KIIT University with hands-on training in the .NET stack (C#, ASP.NET Core, Entity Framework Core) and frontend development with React. I’ve built projects ranging from a personal portfolio to a scalable interactive learning platform. I enjoy translating ideas into clean, performant web apps.
        </p>
        <div className="rounded-2xl border border-neutral-200 dark:border-neutral-800 p-4">
          <h3 className="font-semibold mb-2">Quick facts</h3>
          <ul className="text-sm grid gap-1">
            <li>• Strong in DSA with Java</li>
            <li>• Comfortable with SQL (SQL Server & MySQL)</li>
            <li>• Familiar with Microservices, Unit Testing (NUnit, Moq)</li>
            <li>• Exposure to Salesforce platform fundamentals</li>
          </ul>
        </div>
      </div>
    </Section>
  )
}
