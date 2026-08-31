import { useState } from 'react'
import './index.css'
import ProjectCard from './components/ProjectCard'

const NAV_LINKS = ['About', 'Skills', 'Projects', 'Contact']

const PROJECTS = [
  {
    title: 'Kidum — Learning Management System',
    tech: 'MERN Stack · Redux · JWT',
    desc: 'Live LMS platform for an Israeli client. Features course management, student enrollment, progress tracking, and math equation support via WIRIS.',
    icon: '📚',
    image: '',
    link: 'https://kidum-me.com/',
    badge: '🌍 Live Client'
  },
  {
    title: 'Laboratory Management Portal',
    tech: 'React · Node.js · MongoDB · Express',
    desc: 'End-to-end lab management with test booking, automated report generation, and patient record management.',
    icon: '🔬',
    image: '',
    link: ''
  },
  {
    title: 'Hospital Management Portal',
    tech: 'MERN Stack · Socket.io · Stripe',
    desc: 'Comprehensive hospital system with patient records, real-time appointment scheduling, and integrated billing.',
    icon: '🏥',
    image: '',
    link: ''
  },
  {
    title: 'E-Commerce Portal',
    tech: 'React · Node.js · MongoDB · Stripe',
    desc: 'Full-featured online store with product management, cart, secure checkout, and real-time order tracking.',
    icon: '🛒',
    image: '',
    link: ''
  }
]

const SKILLS = [
  { name: 'React.js', icon: '⚛️' },
  { name: 'Node.js', icon: '🟢' },
  { name: 'MongoDB', icon: '🍃' },
  { name: 'Express.js', icon: '🚂' },
  { name: 'JavaScript', icon: '🟡' },
  { name: 'TypeScript', icon: '🔷' },
  { name: 'Redux', icon: '🔄' },
  { name: 'REST APIs', icon: '🔗' },
  { name: 'TanStack Query', icon: '🔍' },
  { name: 'Zustand', icon: '🐻' },
  { name: 'MySQL', icon: '🗄️' },
  { name: 'Git', icon: '📦' },
]

const SERVICES = [
  { num: '01', icon: '🎓', title: 'Learning Management Systems', desc: 'Custom LMS platforms for educational institutions and corporate training programs.' },
  { num: '02', icon: '🏥', title: 'Healthcare Portals', desc: 'Hospital and laboratory management systems with patient tracking and reporting.' },
  { num: '03', icon: '🛍️', title: 'E-Commerce Solutions', desc: 'Complete online stores with payment integration and inventory management.' },
  { num: '04', icon: '⚙️', title: 'Custom Web Applications', desc: 'Tailored full-stack solutions built around your unique business requirements.' },
]

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <div className="min-h-screen bg-dark noise-bg relative">

      {/* Background orbs */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] rounded-full bg-primary/5 blur-[120px]" />
        <div className="absolute top-[40%] right-[-15%] w-[500px] h-[500px] rounded-full bg-accent/5 blur-[120px]" />
        <div className="absolute bottom-[-10%] left-[30%] w-[400px] h-[400px] rounded-full bg-secondary/5 blur-[100px]" />
      </div>

      {/* ── NAV ── */}
      <nav className="sticky top-0 z-50 border-b border-white/5" style={{ background: 'rgba(5,8,16,0.85)', backdropFilter: 'blur(24px)' }}>
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <a href="#" className="font-display text-xl font-bold text-gradient-subtle">
            Harshil Prajapati
          </a>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map(item => (
              <a key={item} href={`#${item.toLowerCase()}`}
                className="text-sm font-medium text-slate-400 hover:text-primary transition-colors duration-200 relative group">
                {item}
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-primary group-hover:w-full transition-all duration-300" />
              </a>
            ))}
            <a href="/harshil-prajpati-fullstack.pdf" download="Harshil_Prajapati_Resume.pdf"
              className="btn-primary text-sm py-2.5 px-6">
              Resume ↓
            </a>
          </div>

          {/* Mobile hamburger */}
          <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden text-slate-400 hover:text-primary transition-colors p-1">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {menuOpen
                ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />}
            </svg>
          </button>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="md:hidden border-t border-white/5 px-6 py-4 flex flex-col gap-4" style={{ background: 'rgba(5,8,16,0.95)' }}>
            {NAV_LINKS.map(item => (
              <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setMenuOpen(false)}
                className="text-sm font-medium text-slate-400 hover:text-primary transition-colors">
                {item}
              </a>
            ))}
            <a href="/harshil-prajpati-fullstack.pdf" download="Harshil_Prajapati_Resume.pdf"
              className="btn-primary text-sm py-2.5 px-6 self-start">
              Resume ↓
            </a>
          </div>
        )}
      </nav>

      {/* ── HERO ── */}
      <section className="relative z-10 min-h-[92vh] flex items-center px-6 py-24">
        <div className="max-w-6xl mx-auto w-full">
          <div className="max-w-3xl">
            <div className="section-tag animate-fade-in">
              <span className="w-2 h-2 rounded-full bg-secondary animate-pulse inline-block" />
              Available for new projects
            </div>

            <h1 className="font-display text-5xl md:text-7xl font-bold leading-[1.1] mb-6 animate-slide-up">
              <span className="text-white">Building </span>
              <span className="text-gradient">Enterprise</span>
              <br />
              <span className="text-white">Web Solutions</span>
            </h1>

            <p className="text-slate-400 text-lg md:text-xl leading-relaxed mb-10 max-w-2xl">
              MERN Stack developer specializing in custom portals, management systems, and scalable web applications. Turning complex business needs into clean, working software.
            </p>

            <div className="flex flex-wrap gap-4 mb-16">
              <a href="#contact" className="btn-primary">
                Start a Project →
              </a>
              <a href="#projects" className="btn-outline">
                View My Work
              </a>
            </div>

            {/* Stats row */}
            <div className="flex flex-wrap gap-8">
              {[
                { value: '10+', label: 'Projects Delivered' },
                { value: '100%', label: 'Client Satisfaction' },
                { value: '24/7', label: 'Support' },
              ].map((stat, i) => (
                <div key={i} className="flex flex-col">
                  <span className="font-display text-3xl font-bold text-gradient-subtle">{stat.value}</span>
                  <span className="text-xs text-slate-500 uppercase tracking-widest mt-1">{stat.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-slate-600">
          <span className="text-xs uppercase tracking-widest">Scroll</span>
          <div className="w-px h-12 bg-gradient-to-b from-slate-600 to-transparent" />
        </div>
      </section>

      {/* ── ABOUT ── */}
      <section id="about" className="relative z-10 py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="mb-14">
            <div className="section-tag">Why Work With Me</div>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-white">What I Bring</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              { icon: '💼', title: 'Business-Focused', desc: 'I build solutions that solve real problems and deliver measurable ROI, not just pretty interfaces.' },
              { icon: '🔒', title: 'Secure & Scalable', desc: 'Enterprise-grade architecture with JWT auth, proper validation, and room to scale as you grow.' },
              { icon: '💬', title: 'Clear Communication', desc: 'Regular updates, transparent timelines, and honest conversations throughout the project.' },
            ].map((item, i) => (
              <div key={i} className="glass glow-border glass-hover rounded-2xl p-8 transition-all duration-300 group">
                <div className="w-14 h-14 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-2xl mb-6 group-hover:scale-110 transition-transform duration-300">
                  {item.icon}
                </div>
                <h3 className="font-display text-lg font-bold text-white mb-3">{item.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SERVICES ── */}
      <section className="relative z-10 py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="mb-14">
            <div className="section-tag">What I Build</div>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-white">Services</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-5">
            {SERVICES.map((service, i) => (
              <div key={i} className="group glass glow-border glass-hover rounded-2xl p-7 transition-all duration-300 flex gap-5 items-start">
                <div className="shrink-0 w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-xl">
                  {service.icon}
                </div>
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-xs font-bold text-primary/50 font-display">{service.num}</span>
                    <h3 className="font-display text-base font-bold text-white">{service.title}</h3>
                  </div>
                  <p className="text-slate-400 text-sm leading-relaxed">{service.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SKILLS ── */}
      <section id="skills" className="relative z-10 py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="mb-14">
            <div className="section-tag">Tech Stack</div>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-white">Skills</h2>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {SKILLS.map(skill => (
              <div key={skill.name}
                className="glass glow-border glass-hover rounded-xl p-4 flex flex-col items-center gap-2 transition-all duration-300 hover:-translate-y-1 cursor-default group">
                <span className="text-2xl group-hover:scale-110 transition-transform duration-200">{skill.icon}</span>
                <span className="text-xs font-semibold text-slate-300 text-center leading-tight">{skill.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PROJECTS ── */}
      <section id="projects" className="relative z-10 py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="mb-14">
            <div className="section-tag">My Work</div>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-white">Projects</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {PROJECTS.map((project, i) => (
              <ProjectCard key={i} project={project} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ── CONTACT ── */}
      <section id="contact" className="relative z-10 py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="mb-14">
            <div className="section-tag">Get In Touch</div>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-white">Let's Work Together</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-10 items-start">
            {/* Left */}
            <div>
              <p className="text-slate-400 text-lg leading-relaxed mb-8">
                Have a project in mind? I'd love to hear about it. Send me a message and let's discuss how I can help build your next web solution.
              </p>
              <div className="space-y-4">
                {[
                  { icon: '📧', label: 'Email', value: 'harshilp13799@gmail.com', href: 'mailto:harshilp13799@gmail.com' },
                  { icon: '🌍', label: 'Availability', value: 'Remote · Worldwide', href: null },
                  { icon: '⏰', label: 'Response', value: 'Within 24 hours', href: null },
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center text-base shrink-0">
                      {item.icon}
                    </div>
                    <div>
                      <p className="text-xs text-slate-500 uppercase tracking-wider">{item.label}</p>
                      {item.href
                        ? <a href={item.href} className="text-sm text-slate-300 hover:text-primary transition-colors">{item.value}</a>
                        : <p className="text-sm text-slate-300">{item.value}</p>}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right — CTA card */}
            <div className="glass glow-border rounded-2xl p-8">
              <h3 className="font-display text-xl font-bold text-white mb-2">Ready to start?</h3>
              <p className="text-slate-400 text-sm mb-8">Pick the best way to reach me below.</p>
              <div className="flex flex-col gap-3">
                <a href="mailto:harshilp13799@gmail.com" className="btn-primary justify-center text-center">
                  Send Email →
                </a>
                <a href="https://www.linkedin.com/in/harshil-prajapati-098a79171/" target="_blank" rel="noopener noreferrer"
                  className="btn-outline justify-center text-center">
                  LinkedIn
                </a>
                <a href="https://github.com/harshil13799" target="_blank" rel="noopener noreferrer"
                  className="btn-outline justify-center text-center">
                  GitHub
                </a>
                <a href="/harshil-prajpati-fullstack.pdf" download="Harshil_Prajapati_Resume.pdf"
                  className="btn-outline justify-center text-center">
                  Download Resume ↓
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="relative z-10 border-t border-white/5 py-8 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <span className="font-display font-bold text-gradient-subtle">Harshil Prajapati</span>
          <p className="text-slate-600 text-sm">© 2024 · Full Stack Developer · Built with React & Tailwind</p>
          <div className="flex gap-6">
            <a href="https://github.com/harshil13799" target="_blank" rel="noopener noreferrer" className="text-slate-600 hover:text-primary text-sm transition-colors">GitHub</a>
            <a href="https://www.linkedin.com/in/harshil-prajapati-098a79171/" target="_blank" rel="noopener noreferrer" className="text-slate-600 hover:text-primary text-sm transition-colors">LinkedIn</a>
          </div>
        </div>
      </footer>

    </div>
  )
}
