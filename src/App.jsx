import './index.css'

function App() {
  const projects = [
    { title: 'Learning Management System', tech: 'MERN Stack, Redux, JWT', desc: 'Complete LMS with course management, student enrollment, and progress tracking', icon: '📚' },
    { title: 'Laboratory Management Portal', tech: 'React, Node.js, MongoDB, Express', desc: 'Lab test booking, report generation, and patient management system', icon: '🔬' },
    { title: 'Hospital Management Portal', tech: 'MERN Stack, Socket.io, Stripe', desc: 'Patient records, appointment scheduling, and billing system', icon: '🏥' },
    { title: 'E-Commerce Portal', tech: 'React, Node.js, MongoDB, Payment Gateway', desc: 'Full-featured online store with cart, checkout, and order tracking', icon: '🛒' }
  ]

  const skills = ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'JavaScript', 'TypeScript', 'Redux', 'REST APIs', 'Git', 'TanStack Query', 'Zustand', 'MySQL']

  return (
    <div className="min-h-screen bg-black">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-black/95 backdrop-blur-xl border-b border-primary/20 shadow-lg shadow-primary/10">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <h2 className="text-2xl font-black bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent animate-glow">
            Harshil Prajapati
          </h2>
          <div className="flex gap-8">
            {['About', 'Skills', 'Projects', 'Contact'].map(item => (
              <a key={item} href={`#${item.toLowerCase()}`} 
                className="text-sm font-semibold uppercase tracking-wider text-gray-300 hover:text-primary transition-all relative group">
                {item}
                <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-gradient-to-r from-primary to-secondary group-hover:w-full transition-all duration-300"></span>
              </a>
            ))}
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden py-32 px-6">
        <div className="absolute inset-0 bg-gradient-radial from-primary/10 via-transparent to-transparent"></div>
        <div className="max-w-5xl mx-auto text-center relative z-10">
          <div className="inline-block px-6 py-2 mb-8 bg-primary/10 border-2 border-primary/50 rounded-full text-primary font-bold text-sm uppercase tracking-wide animate-float shadow-lg shadow-primary/30">
            🚀 Professional MERN Stack Developer | Open for Business
          </div>
          <h1 className="text-6xl md:text-7xl font-black mb-6 leading-tight animate-slideUp">
            <span className="bg-gradient-to-r from-primary via-blue-400 to-secondary bg-clip-text text-transparent">
              Enterprise Web
            </span>
            <br />
            <span className="text-white">Solutions</span>
          </h1>
          <p className="text-xl text-gray-400 mb-12 max-w-3xl mx-auto">
            Transform your business with custom web portals and management systems
          </p>
          
          {/* Stats */}
          <div className="flex flex-wrap justify-center gap-8 mb-12">
            {[
              { value: '100%', label: 'Client Satisfaction' },
              { value: '24/7', label: 'Support' },
              { value: 'On-Time', label: 'Delivery' }
            ].map((stat, i) => (
              <div key={i} className="px-8 py-6 bg-primary/5 border-2 border-primary/30 rounded-2xl hover:bg-primary/10 hover:border-primary hover:-translate-y-2 hover:shadow-2xl hover:shadow-primary/40 transition-all duration-300">
                <div className="text-4xl font-black bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent mb-2">
                  {stat.value}
                </div>
                <div className="text-xs text-gray-500 uppercase tracking-widest font-bold">{stat.label}</div>
              </div>
            ))}
          </div>

          <a href="#contact" 
            className="inline-block px-12 py-4 bg-gradient-to-r from-primary to-blue-500 text-black font-bold text-lg rounded-full hover:-translate-y-2 hover:shadow-2xl hover:shadow-primary/60 transition-all duration-300 uppercase tracking-wide">
            Get Free Consultation →
          </a>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <span className="inline-block px-6 py-2 bg-primary/10 border border-primary/30 rounded-full text-primary text-sm font-bold uppercase tracking-widest mb-4">
              Why Work With Me
            </span>
            <h2 className="text-5xl font-black text-white">Why Choose Me</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: '💼', title: 'Business-Focused', desc: 'Solutions designed to increase efficiency and ROI' },
              { icon: '🔒', title: 'Secure & Scalable', desc: 'Enterprise-grade security with room to grow' },
              { icon: '💬', title: 'Clear Communication', desc: 'Regular updates and transparent project management' }
            ].map((item, i) => (
              <div key={i} className="group p-10 bg-gradient-to-br from-primary/5 to-blue-500/5 border-2 border-primary/20 rounded-3xl hover:border-primary hover:-translate-y-4 hover:shadow-2xl hover:shadow-primary/30 transition-all duration-500">
                <div className="text-6xl mb-6 group-hover:scale-110 transition-transform duration-300">{item.icon}</div>
                <h3 className="text-2xl font-bold text-primary mb-3">{item.title}</h3>
                <p className="text-gray-400 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24 px-6 bg-gradient-radial from-primary/5 via-transparent to-transparent">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <span className="inline-block px-6 py-2 bg-primary/10 border border-primary/30 rounded-full text-primary text-sm font-bold uppercase tracking-widest mb-4">
              What I Offer
            </span>
            <h2 className="text-5xl font-black text-white">Services Offered</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {[
              { num: '01', icon: '🎓', title: 'Learning Management Systems', desc: 'Custom LMS platforms for educational institutions and corporate training' },
              { num: '02', icon: '🏥', title: 'Healthcare Portals', desc: 'Hospital and laboratory management systems with patient tracking' },
              { num: '03', icon: '🛍️', title: 'E-Commerce Solutions', desc: 'Complete online stores with payment integration and inventory management' },
              { num: '04', icon: '⚙️', title: 'Custom Web Applications', desc: 'Tailored solutions for your unique business requirements' }
            ].map((service, i) => (
              <div key={i} className="group relative p-8 bg-primary/5 border-2 border-primary/20 rounded-3xl hover:border-primary hover:translate-x-2 hover:shadow-2xl hover:shadow-primary/30 transition-all duration-500 overflow-hidden">
                <div className="absolute top-8 right-8 text-8xl font-black text-primary/10">{service.num}</div>
                <h3 className="text-2xl font-bold text-white mb-4 relative z-10">{service.icon} {service.title}</h3>
                <p className="text-gray-400 leading-relaxed relative z-10">{service.desc}</p>
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary to-secondary scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <span className="inline-block px-6 py-2 bg-primary/10 border border-primary/30 rounded-full text-primary text-sm font-bold uppercase tracking-widest mb-4">
              Tech Stack
            </span>
            <h2 className="text-5xl font-black text-white">Skills</h2>
          </div>
          <div className="flex flex-wrap justify-center gap-4">
            {skills.map(skill => (
              <span key={skill} 
                className="px-8 py-4 bg-primary/10 border-2 border-primary/30 rounded-full text-primary font-bold hover:bg-primary hover:text-black hover:-translate-y-2 hover:shadow-xl hover:shadow-primary/50 transition-all duration-300 cursor-pointer">
                {skill}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <span className="inline-block px-6 py-2 bg-primary/10 border border-primary/30 rounded-full text-primary text-sm font-bold uppercase tracking-widest mb-4">
              My Work
            </span>
            <h2 className="text-5xl font-black text-white">Portfolio</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, i) => (
              <div key={i} className="group relative p-10 bg-gradient-to-br from-primary/5 to-blue-500/5 border-2 border-primary/20 rounded-3xl hover:border-primary hover:-translate-y-4 hover:shadow-2xl hover:shadow-primary/30 transition-all duration-500 overflow-hidden">
                <div className="absolute top-8 right-8 text-9xl font-black text-primary/5">{String(i + 1).padStart(2, '0')}</div>
                <div className="text-6xl mb-6 relative z-10">{project.icon}</div>
                <h3 className="text-2xl font-bold text-white mb-3 relative z-10">{project.title}</h3>
                <p className="text-primary text-sm font-bold uppercase tracking-wider mb-3 relative z-10">{project.tech}</p>
                <p className="text-gray-400 leading-relaxed mb-6 relative z-10">{project.desc}</p>
                <span className="inline-block px-6 py-2 bg-secondary/20 border-2 border-secondary/50 rounded-full text-secondary text-sm font-bold uppercase tracking-wide relative z-10">
                  ✓ Delivered Successfully
                </span>
                <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-primary to-secondary scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 px-6 bg-gradient-radial from-primary/10 via-transparent to-transparent">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-5xl font-black text-white mb-6">Ready to Start Your Project?</h2>
          <p className="text-xl text-gray-400 mb-12">
            Let's discuss how I can help transform your business with a custom web solution
          </p>
          <div className="space-y-4 mb-12">
            <p className="text-gray-400 font-semibold">📧 harshilp13799@gmail.com</p>
            <p className="text-gray-400 font-semibold">🌍 Available for remote projects worldwide</p>
            <p className="text-gray-400 font-semibold">⏰ Flexible hours to match your timezone</p>
          </div>
          <div className="flex flex-wrap justify-center gap-6">
            <a href="mailto:harshilp13799@gmail.com" 
              className="px-10 py-4 bg-gradient-to-r from-primary to-blue-500 text-black font-bold rounded-full hover:-translate-y-2 hover:shadow-2xl hover:shadow-primary/60 transition-all duration-300 uppercase tracking-wide">
              Send Email
            </a>
            <a href="https://www.linkedin.com/in/harshil-prajapati-098a79171/" target="_blank" rel="noopener noreferrer"
              className="px-10 py-4 bg-gradient-to-r from-primary to-blue-500 text-black font-bold rounded-full hover:-translate-y-2 hover:shadow-2xl hover:shadow-primary/60 transition-all duration-300 uppercase tracking-wide">
              LinkedIn
            </a>
            <a href="https://github.com/harshil13799" target="_blank" rel="noopener noreferrer"
              className="px-10 py-4 bg-gradient-to-r from-primary to-blue-500 text-black font-bold rounded-full hover:-translate-y-2 hover:shadow-2xl hover:shadow-primary/60 transition-all duration-300 uppercase tracking-wide">
              GitHub
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 border-t border-primary/20 text-center text-gray-600 font-semibold">
        <p>© 2024 Harshil Prajapati | Professional Web Development Services</p>
      </footer>
    </div>
  )
}

export default App
