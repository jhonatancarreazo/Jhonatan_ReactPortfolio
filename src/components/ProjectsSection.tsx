import React, { useState } from 'react';
import { ExternalLink, ArrowUpRight, X, Code2 } from 'lucide-react';
import { Project } from '../types';
import { getContent, type Lang } from '../i18n';

interface ProjectsSectionProps {
  lang?: Lang;
}

const getProjectTypeLabel = (type: Project['type'], lang: Lang): string => {
  if (lang === 'es') return type;
  return type === 'Proyecto Real' ? 'Real Project' : 'High-Performance Demo';
};

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({ lang = 'es' }) => {
  const isEn = lang === 'en';
  const [selectedFilter, setSelectedFilter] = useState<'all' | 'negocio' | 'marca' | 'catalogo'>('all');
  const [activeProjectModal, setActiveProjectModal] = useState<Project | null>(null);

  const { projects: projectsData } = getContent(lang);
  const projects = projectsData.items as unknown as Project[];

  const filteredProjects = projects.filter((p) => {
    if (selectedFilter === 'all') return true;
    return p.filterGroup === selectedFilter;
  });

  return (
    <section id="proyectos" className="py-20 md:py-28 bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <div className="text-xs font-semibold uppercase tracking-wider text-emerald-400 mb-2">
              {isEn ? 'Portfolio & Case Studies' : 'Portafolio y Casos de Estudio'}
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              {isEn
                ? 'Real client work and functional demos'
                : 'Trabajo real y demostraciones funcionales'}
            </h2>
            <p className="mt-3 text-slate-300 text-sm sm:text-base leading-relaxed">
              {isEn
                ? 'An honest showcase of my work: production projects built for real clients alongside high-performance demos you can explore.'
                : 'Presento mis capacidades con honestidad: proyectos desarrollados para clientes reales y prototipos comerciales de alto rendimiento que puedes probar tú mismo.'}
            </p>
          </div>

          {/* Filter Tabs */}
          <div className="flex items-center gap-1.5 p-1 bg-slate-900 border border-slate-800 rounded-xl overflow-x-auto shrink-0">
            <button
              onClick={() => setSelectedFilter('all')}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap ${
                selectedFilter === 'all'
                  ? 'bg-emerald-500 text-slate-950 font-semibold shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {isEn ? `All (${projects.length})` : `Todos (${projects.length})`}
            </button>
            <button
              onClick={() => setSelectedFilter('negocio')}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap ${
                selectedFilter === 'negocio'
                  ? 'bg-emerald-500 text-slate-950 font-semibold shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {isEn ? 'Business & Local' : 'Negocios Locales'}
            </button>
            <button
              onClick={() => setSelectedFilter('marca')}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap ${
                selectedFilter === 'marca'
                  ? 'bg-emerald-500 text-slate-950 font-semibold shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {isEn ? 'Personal Brand' : 'Marca Personal'}
            </button>
            <button
              onClick={() => setSelectedFilter('catalogo')}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap ${
                selectedFilter === 'catalogo'
                  ? 'bg-emerald-500 text-slate-950 font-semibold shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {isEn ? 'Digital Catalogs' : 'Catálogos WhatsApp'}
            </button>
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="flex flex-col bg-slate-900/90 border border-slate-800 hover:border-slate-700 rounded-2xl overflow-hidden transition-all group"
            >
              {/* Image Preview */}
              <div className="relative aspect-[16/10] bg-slate-950 overflow-hidden border-b border-slate-800">
                <img
                  src={project.imageSrc}
                  alt={project.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top group-hover:scale-103 transition-transform duration-300"
                />

                <div className="absolute top-3 right-3 px-2.5 py-1 rounded bg-slate-950/80 backdrop-blur-sm border border-slate-700/80 text-[11px] font-medium text-emerald-300 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  <span>{getProjectTypeLabel(project.type, lang)}</span>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 text-xs text-slate-400 mb-2">
                    <span className="text-emerald-400 font-medium">{project.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{isEn ? 'Mobile-First' : 'Optimizado Móvil'}</span>
                  </div>

                  <h3 className="text-lg font-bold text-white mb-2 group-hover:text-emerald-300 transition-colors">
                    {project.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-300 mb-4 line-clamp-3 leading-relaxed">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-x-2 gap-y-1 text-[11px] text-slate-400 mb-5 font-mono">
                    {project.technologies.slice(0, 3).map((tech, i) => (
                      <span key={i} className="text-slate-400">
                        #{tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="pt-4 border-t border-slate-800 flex items-center justify-between gap-2">
                  <button
                    onClick={() => setActiveProjectModal(project)}
                    className="text-xs font-semibold text-emerald-400 hover:text-emerald-300 transition-colors flex items-center gap-1"
                  >
                    <span>{isEn ? 'View details & solution' : 'Ver detalles y solución'}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>

                  <div className="flex items-center gap-2">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={
                          isEn
                            ? `GitHub code for ${project.title}`
                            : `Código en GitHub de ${project.title}`
                        }
                        className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 transition-colors"
                      >
                        <Code2 className="w-3.5 h-3.5" />
                      </a>
                    )}

                    {project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium flex items-center gap-1.5 transition-colors"
                      >
                        <span>{isEn ? 'Live demo' : 'Abrir demo'}</span>
                        <ExternalLink className="w-3 h-3 text-slate-400" />
                      </a>
                    ) : (
                      !project.githubUrl && (
                        <button
                          onClick={() => setActiveProjectModal(project)}
                          className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium flex items-center gap-1.5 transition-colors"
                        >
                          <span>{isEn ? 'Explore' : 'Explorar'}</span>
                        </button>
                      )
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Case Study Modal */}
      {activeProjectModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeProjectModal.title}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fade-in"
        >
          <div className="relative w-full max-w-2xl bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
            {/* Modal Header */}
            <div className="p-6 border-b border-slate-800 flex items-center justify-between">
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
                  {activeProjectModal.category} · {getProjectTypeLabel(activeProjectModal.type, lang)}
                </span>
                <h3 className="text-xl font-bold text-white mt-1">
                  {activeProjectModal.title}
                </h3>
              </div>
              <button
                onClick={() => setActiveProjectModal(null)}
                aria-label={isEn ? 'Close modal' : 'Cerrar modal'}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-6 overflow-y-auto space-y-6 text-sm text-slate-300">
              <div className="aspect-[16/9] rounded-xl overflow-hidden border border-slate-800">
                <img
                  src={activeProjectModal.imageSrc}
                  alt={activeProjectModal.title}
                  className="w-full h-full object-cover"
                />
              </div>

              <div>
                <h4 className="text-white font-semibold mb-1 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                  {isEn ? 'The Client / Business Challenge:' : 'El Reto del Cliente / Negocio:'}
                </h4>
                <p className="text-slate-300 leading-relaxed text-xs sm:text-sm">
                  {activeProjectModal.clientNeed}
                </p>
              </div>

              <div>
                <h4 className="text-white font-semibold mb-1 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  {isEn ? 'The Solution Built:' : 'La Solución Implementada:'}
                </h4>
                <p className="text-slate-300 leading-relaxed text-xs sm:text-sm">
                  {activeProjectModal.solution}
                </p>
              </div>

              <div>
                <h4 className="text-white font-semibold mb-2">
                  {isEn ? 'Tech Stack & Approach:' : 'Tecnologías y Enfoque:'}
                </h4>
                <div className="flex flex-wrap gap-2">
                  {activeProjectModal.technologies.map((t, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-1 rounded bg-slate-950 border border-slate-800 text-xs font-mono text-slate-300"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="p-4 px-6 border-t border-slate-800 bg-slate-950/60 flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs text-slate-400">{activeProjectModal.demoNote}</span>
              <div className="flex items-center gap-2">
                {activeProjectModal.githubUrl && (
                  <a
                    href={activeProjectModal.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold rounded-lg inline-flex items-center gap-1.5"
                  >
                    <Code2 className="w-3.5 h-3.5" />
                    <span>GitHub</span>
                  </a>
                )}
                {activeProjectModal.liveUrl && (
                  <a
                    href={activeProjectModal.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-2 bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-semibold rounded-lg inline-flex items-center gap-1.5"
                  >
                    <span>{isEn ? 'View live demo' : 'Ver demo'}</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
                <button
                  onClick={() => setActiveProjectModal(null)}
                  className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white text-xs font-semibold rounded-lg"
                >
                  {isEn ? 'Close' : 'Cerrar'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
