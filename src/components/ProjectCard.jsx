export default function ProjectCard({ project, index }) {
  return (
    <div className="group relative glass glow-border rounded-2xl overflow-hidden transition-all duration-500 hover:-translate-y-2 flex flex-col">
      {/* Top accent line */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

      {/* Image or Icon Banner */}
      {project.image ? (
        <div className="relative h-48 overflow-hidden">
          <img src={project.image} alt={project.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
          <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/40 to-transparent" />
          <span className="absolute bottom-4 left-4 text-3xl">{project.icon}</span>
          {project.badge && (
            <span className="absolute top-3 right-3 px-3 py-1 bg-yellow-500/20 border border-yellow-500/40 rounded-full text-yellow-400 text-xs font-semibold backdrop-blur-sm">
              {project.badge}
            </span>
          )}
        </div>
      ) : (
        <div className="relative h-44 flex items-center justify-center overflow-hidden bg-gradient-to-br from-primary/5 via-accent/5 to-secondary/5">
          <div className="absolute inset-0 bg-grid-pattern opacity-50" />
          <div className="relative flex flex-col items-center gap-3">
            <span className="text-6xl group-hover:scale-110 transition-transform duration-300">{project.icon}</span>
            <span className="text-xs font-semibold text-primary/60 uppercase tracking-widest">
              {String(index + 1).padStart(2, '0')} / Project
            </span>
          </div>
          {project.badge && (
            <span className="absolute top-3 right-3 px-3 py-1 bg-yellow-500/20 border border-yellow-500/40 rounded-full text-yellow-400 text-xs font-semibold">
              {project.badge}
            </span>
          )}
        </div>
      )}

      {/* Content */}
      <div className="p-6 flex flex-col flex-1">
        <h3 className="font-display text-lg font-bold text-white mb-1 leading-snug">{project.title}</h3>
        <p className="text-primary text-xs font-semibold uppercase tracking-wider mb-3 opacity-80">{project.tech}</p>
        <p className="text-slate-400 text-sm leading-relaxed flex-1 mb-5">{project.desc}</p>

        {/* Footer badges */}
        <div className="flex flex-wrap gap-2 pt-4 border-t border-white/5">
          <span className="px-3 py-1 bg-secondary/10 border border-secondary/25 rounded-full text-secondary text-xs font-semibold">
            ✓ Delivered
          </span>
          {project.link && (
            <a href={project.link} target="_blank" rel="noopener noreferrer"
              className="px-3 py-1 bg-primary/10 border border-primary/30 rounded-full text-primary text-xs font-semibold hover:bg-primary hover:text-dark transition-all duration-200 ml-auto">
              View Live →
            </a>
          )}
        </div>
      </div>
    </div>
  )
}
