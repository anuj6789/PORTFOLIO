import React, { useState, useEffect } from 'react';

// A component for the glowing divider lines
const GlowingDivider = () => (
    <div className="relative my-12">
        <div className="absolute inset-0 flex items-center" aria-hidden="true">
            <div className="w-full border-t border-gray-700" />
        </div>
        <div className="relative flex justify-center">
            <span className="bg-gray-900 px-2">
                <div className="h-1 w-20 bg-cyan-400 rounded-full blur-sm" />
            </span>
        </div>
    </div>
);


// Main App Component
const App = () => {
  return (
    <div className="bg-gray-900 min-h-screen font-sans text-gray-300">
        <Header />
        <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <Hero />
            <About />
            <Skills />
            <Experience />
            <Projects />
            <Education />
        </main>
        <Footer />
    </div>
  );
};

// --- COMPONENTS ---

// Header Component
const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const navLinks = ['About', 'Skills', 'Experience', 'Projects', 'Education'];

  return (
    <header className="bg-gray-900/80 backdrop-blur-md shadow-lg shadow-cyan-500/10 sticky top-0 z-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex-shrink-0">
            <a href="#home" className="text-2xl font-bold text-white tracking-wider">ANUJ KUMAR</a>
          </div>
          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            {navLinks.map(link => (
              <a key={link} href={`#${link.toLowerCase()}`} className="text-gray-300 hover:text-cyan-400 transition duration-300 font-medium pb-2 border-b-2 border-transparent hover:border-cyan-400">
                {link}
              </a>
            ))}
          </nav>
          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-gray-300 hover:text-white focus:outline-none">
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>
      {/* Mobile Navigation */}
      {isOpen && (
        <div className="md:hidden bg-gray-900/95 backdrop-blur-md border-t border-gray-800">
          <nav className="px-2 pt-2 pb-4 space-y-1 sm:px-3">
             {navLinks.map(link => (
              <a key={link} href={`#${link.toLowerCase()}`} onClick={() => setIsOpen(false)} className="block px-3 py-2 rounded-md text-base font-medium text-gray-300 hover:text-gray-900 hover:bg-cyan-400 transition duration-300">
                {link}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
};

// Hero Section Component
const Hero = () => (
  <section id="home" className="text-center py-20 md:py-32">
    <div className="max-w-4xl mx-auto">
      <h1 className="text-5xl md:text-7xl font-extrabold text-white leading-tight">
        Anuj Kumar
      </h1>
      <p className="mt-4 text-xl md:text-2xl text-gray-400">
        Aspiring Full Stack Engineer
      </p>
      <div className="mt-8 flex justify-center items-center space-x-6">
        <a href="https://www.linkedin.com/in/anuj-kumar-661151279" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-cyan-400 transition duration-300">
          <LinkedinIcon className="h-8 w-8" />
        </a>
        <a href="https://github.com/anuj6789" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition duration-300">
          <GithubIcon className="h-8 w-8" />
        </a>
        <a href="mailto:anuj141171@gmail.com" className="text-gray-400 hover:text-red-500 transition duration-300">
          <MailIcon className="h-8 w-8" />
        </a>
         <a href="tel:+917782815291" className="text-gray-400 hover:text-green-500 transition duration-300">
          <PhoneIcon className="h-8 w-8" />
        </a>
      </div>
    </div>
  </section>
);


// Section Wrapper Component for consistent styling
const Section = ({ id, title, children }) => (
    <section id={id} className="py-16 md:py-20">
        <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-center text-white mb-4">{title}</h2>
            <GlowingDivider />
            {children}
        </div>
    </section>
);

// About Section Component
const About = () => (
    <Section id="about" title="About Me">
        <div className="bg-gray-800/50 p-8 rounded-lg shadow-lg border border-gray-700/50">
            <p className="text-center text-lg text-gray-300 max-w-3xl mx-auto leading-relaxed">
                I am an aspiring Full Stack Engineer with comprehensive training in the .NET stack (C#, ASP.NET Core, Entity Framework Core, React), Data Structures & Algorithms (DSA) in Java, and SQL. I'm proficient in Microservices and Unit Testing (NUnit, Moq), with additional exposure to Salesforce platform fundamentals and automation. I am eager to contribute my skills to develop and deploy scalable web solutions.
            </p>
        </div>
    </Section>
);

// Skills Section Component
const Skills = () => {
    const skills = {
        "Programming": ["C", "C#", "Java", "Python", "SQL"],
        "Web Frameworks/Libraries": ["ASP.NET Core", "React", "Node.js", "Entity Framework Core", "Web API"],
        "Databases": ["SQL Server", "MySQL"],
        "Tools & Concepts": ["Visual Studio", "Postman", "Git", "OOP", "NUnit", "IntelliJ IDEA", "Vercel", "Salesforce"]
    };

    return (
        <Section id="skills" title="Technical Skills">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                {Object.entries(skills).map(([category, items]) => (
                    <div key={category} className="bg-gray-800/50 p-6 rounded-lg shadow-lg hover:shadow-cyan-500/20 border border-gray-700/50 transition-all duration-300 hover:border-cyan-400/50">
                        <h3 className="text-xl font-semibold text-white mb-4">{category}</h3>
                        <ul className="space-y-3">
                            {items.map(skill => (
                                <li key={skill} className="flex items-center text-gray-300">
                                    <CheckCircleIcon className="h-6 w-6 text-cyan-400 mr-3 flex-shrink-0" />
                                    <span>{skill}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>
        </Section>
    );
};

// Experience Section Component
const Experience = () => {
    const experiences = [
        {
            role: ".NET Full Stack Engineer Track",
            company: "Cognizant Digital Nurture 4.0",
            date: "June-August",
            description: "Completed intensive .NET Full Stack development training covering C#, ASP.NET Core, React, Entity Framework Core, and SQL."
        },
        {
            role: "Salesforce Training Program",
            company: "PwC CTDP 3.0",
            date: "July 2025",
            description: "Selected for specialized training in Salesforce platform fundamentals and application development."
        },
        {
            role: "Web Development Intern",
            company: "CodeClause",
            date: "",
            description: "Developed user-centric web applications, including a dynamic weather app utilizing real-time data."
        },
        {
            role: "AI/ML Intern",
            company: "AICTE",
            date: "",
            description: "Worked on machine learning projects using Python, contributing to various AI/ML solutions."
        }
    ];

    return (
        <Section id="experience" title="Training & Internships">
            <div className="relative border-l-2 border-cyan-700/50 ml-6 md:ml-0 pl-4">
                 {experiences.map((exp, index) => (
                    <div key={index} className="mb-10 ml-10 p-6 bg-gray-800/50 rounded-lg shadow-md border border-gray-700/50">
                        <span className="absolute flex items-center justify-center w-8 h-8 bg-gray-800 rounded-full -left-4 ring-8 ring-gray-900 border-2 border-cyan-400">
                            <BriefcaseIcon className="w-5 h-5 text-cyan-300" />
                        </span>
                        <h3 className="flex items-center mb-1 text-xl font-semibold text-white">
                            {exp.role}
                            <span className="text-sm font-medium text-cyan-300 bg-cyan-900/50 rounded-full px-2.5 py-0.5 ml-3">{exp.company}</span>
                        </h3>
                        {exp.date && <time className="block mb-2 text-sm font-normal leading-none text-gray-500">{exp.date}</time>}
                        <p className="text-base font-normal text-gray-400">{exp.description}</p>
                    </div>
                ))}
            </div>
        </Section>
    );
};

// Projects Section Component
const Projects = () => {
    const projects = [
        {
            title: "Personal Portfolio",
            description: "Developed a responsive personal portfolio/blog website using React.js to showcase projects and technical articles. Designed interactive UI elements and ensured cross-browser compatibility.",
            tech: ["React.js", "JavaScript", "HTML", "CSS", "Git"],
            link: "https://github.com/anuj6789/Projects_AND_Certificates"
        },
        {
            title: "Interactive Learning Platform",
            description: "Designed and developed a scalable web application for course management, featuring secure user authentication and content delivery.",
            tech: ["C#", "ASP.NET Core", "React", "EF Core", "SQL Server", "Azure", "Git", "NUnit", "Moq"],
            link: "https://github.com/anuj6789/Projects_AND_Certificates"
        },
        {
            title: "Salesforce CRM Automation Solution",
            description: "Designed and implemented custom objects, fields, and user interfaces within Salesforce App Builder to tailor CRM functionality.",
            tech: ["Salesforce App Builder", "Custom Objects", "Flows", "Reports", "Dashboards"],
            link: "https://github.com/anuj6789/Projects_AND_Certificates"
        }
    ];

    return (
        <Section id="projects" title="Projects">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {projects.map((project, index) => (
                    <div key={index} className="bg-gray-800/50 rounded-lg shadow-lg overflow-hidden flex flex-col hover:scale-105 transition-transform duration-300 border border-gray-700/50">
                        <div className="p-6 flex-grow">
                            <h3 className="text-xl font-bold text-white mb-2">{project.title}</h3>
                            <p className="text-gray-400 mb-4 flex-grow">{project.description}</p>
                            <div className="flex flex-wrap gap-2 mb-4">
                                {project.tech.map(t => <span key={t} className="text-xs font-semibold inline-block py-1 px-2.5 uppercase rounded-full text-cyan-300 bg-cyan-900/50">{t}</span>)}
                            </div>
                        </div>
                        <div className="p-6 bg-gray-900/50 border-t border-gray-700/50">
                            <a href={project.link} target="_blank" rel="noopener noreferrer" className="font-medium text-cyan-400 hover:text-cyan-200 transition duration-300 inline-flex items-center">
                                View on GitHub <ArrowRightIcon className="w-4 h-4 ml-2" />
                            </a>
                        </div>
                    </div>
                ))}
            </div>
        </Section>
    );
};

// Education Section Component
const Education = () => {
    const educationHistory = [
        {
            degree: "B.Tech. in Computer Science and Engineering",
            institution: "Kalinga Institute of Industrial Technology, Bhubaneswar",
            date: "Aug. 2022 - Current",
            score: "CGPA: 7.40"
        },
        {
            degree: "12th - CBSE",
            institution: "Saint Joseph's School",
            date: "2022",
            score: "Percentage: 70.4%"
        },
        {
            degree: "10th - CBSE",
            institution: "Saint Joseph's School",
            date: "2020",
            score: "Percentage: 80.33%"
        }
    ];
    return (
        <Section id="education" title="Education">
            <div className="space-y-8">
                {educationHistory.map((edu, index) => (
                    <div key={index} className="bg-gray-800/50 p-6 rounded-lg shadow-md flex items-start space-x-6 border border-gray-700/50">
                        <div className="flex-shrink-0">
                            <div className="w-12 h-12 bg-gray-800 rounded-full flex items-center justify-center border-2 border-cyan-400">
                                <AcademicCapIcon className="w-7 h-7 text-cyan-300" />
                            </div>
                        </div>
                        <div>
                            <h3 className="text-xl font-semibold text-white">{edu.degree}</h3>
                            <p className="text-gray-400">{edu.institution}</p>
                            <div className="flex items-center text-sm text-gray-500 mt-1">
                                <CalendarIcon className="w-4 h-4 mr-1.5" />
                                <span>{edu.date}</span>
                                <span className="mx-2">|</span>
                                <StarIcon className="w-4 h-4 mr-1.5" />
                                <span>{edu.score}</span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </Section>
    );
};


// Footer Component
const Footer = () => (
    <footer className="bg-gray-900/80 text-white mt-16">
        <div className="container mx-auto py-6 px-4 sm:px-6 lg:px-8 text-center border-t border-gray-700/50">
            <p>&copy; {new Date().getFullYear()} Anuj Kumar. All Rights Reserved.</p>
            <p className="text-sm text-gray-500 mt-1">Built with React & Tailwind CSS</p>
        </div>
    </footer>
);

// --- ICONS (Lucide React style) ---

const Icon = ({ children, ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    {children}
  </svg>
);

const LinkedinIcon = (props) => (
  <Icon {...props}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </Icon>
);

const GithubIcon = (props) => (
  <Icon {...props}>
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
  </Icon>
);

const MailIcon = (props) => (
  <Icon {...props}>
    <rect x="2" y="4" width="20" height="16" rx="2" />
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
  </Icon>
);

const PhoneIcon = (props) => (
    <Icon {...props}>
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
    </Icon>
);


const CheckCircleIcon = (props) => (
  <Icon {...props}>
    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
    <polyline points="22 4 12 14.01 9 11.01" />
  </Icon>
);

const BriefcaseIcon = (props) => (
  <Icon {...props}>
    <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
    <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
  </Icon>
);

const ArrowRightIcon = (props) => (
  <Icon {...props}>
    <line x1="5" y1="12" x2="19" y2="12" />
    <polyline points="12 5 19 12 12 19" />
  </Icon>
);

const AcademicCapIcon = (props) => (
    <Icon {...props}>
        <path d="M22 10v6M2 10l10-5 10 5-10 5z"/>
        <path d="M6 12v5c0 1.66 4 3 10 0v-5"/>
    </Icon>
);

const CalendarIcon = (props) => (
    <Icon {...props}>
        <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
        <line x1="16" y1="2" x2="16" y2="6"/>
        <line x1="8" y1="2" x2="8" y2="6"/>
        <line x1="3" y1="10" x2="21" y2="10"/>
    </Icon>
);

const StarIcon = (props) => (
    <Icon {...props}>
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
    </Icon>
);


export default App;
