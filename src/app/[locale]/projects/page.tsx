import {useLocale} from 'next-intl';
import { Link } from '@/i18n/routing';
import { getProjects, getTranslatedStatus } from '@/lib/blog';

export default function ProjectsPage() {
  const locale = useLocale();
  
  const projects = getProjects(locale);
  const categories = [...new Set(projects.flatMap(project => project.categories))];
  const statuses = [...new Set(projects.map(project => project.status))];

  const statusColors = {
    'completed': 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400',
    'in-development': 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400',
    'active': 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400',
    'archived': 'bg-slate-100 text-slate-800 dark:bg-slate-700 dark:text-slate-300'
  };

  return (
    <div className="container mx-auto px-4 py-16">
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-6xl font-bold text-slate-800 dark:text-slate-200 mb-4">
          {locale === 'fr' ? 'Projets' : 'Projects'}
        </h1>
        <p className="text-xl text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
          {locale === 'fr' 
            ? "Une vitrine de mes projets de développement et expérimentations"
            : "A showcase of my development projects and experiments"
          }
        </p>
      </div>

      {/* Filters */}
      <div className="mb-12 space-y-6">
        {/* Categories */}
        <div>
          <h3 className="text-lg font-medium text-slate-800 dark:text-slate-200 mb-3">
            {locale === 'fr' ? 'Catégories' : 'Categories'}
          </h3>
          <div className="flex flex-wrap gap-3">
            {categories.map((category) => (
              <span key={category} className="px-4 py-2 bg-purple-100 dark:bg-purple-900/20 text-purple-800 dark:text-purple-300 rounded-full text-sm font-medium">
                {category}
              </span>
            ))}
          </div>
        </div>

        {/* Status */}
        <div>
          <h3 className="text-lg font-medium text-slate-800 dark:text-slate-200 mb-3">
            {locale === 'fr' ? 'Statuts' : 'Status'}
          </h3>
          <div className="flex flex-wrap gap-3">
            {statuses.map((status) => (
              <span key={status} className={`px-4 py-2 rounded-full text-sm font-medium ${statusColors[status as keyof typeof statusColors]}`}>
                {getTranslatedStatus(status, locale)}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project) => (
          <article key={project.slug} className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-sm rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 border border-slate-200/50 dark:border-slate-700/50 overflow-hidden group">
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${statusColors[project.status as keyof typeof statusColors]}`}>
                  {getTranslatedStatus(project.status, locale)}
                </span>
                <time className="text-sm text-slate-500 dark:text-slate-400">
                  {new Date(project.date).getFullYear()}
                </time>
              </div>
              
              <h2 className="text-xl font-semibold mb-3 text-slate-800 dark:text-slate-200 leading-tight group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                <Link href={`/projects/${project.slug}` as '/projects'}>
                  {project.title}
                </Link>
              </h2>
              
              <p className="text-slate-600 dark:text-slate-400 mb-4 line-clamp-3">
                {project.description}
              </p>
              
              <div className="flex flex-wrap gap-2 mb-6">
                {project.technologies.slice(0, 4).map((tech) => (
                  <span key={tech} className="px-2 py-1 bg-blue-100 dark:bg-blue-900/20 text-blue-800 dark:text-blue-300 rounded text-xs">
                    {tech}
                  </span>
                ))}
                {project.technologies.length > 4 && (
                  <span className="px-2 py-1 bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 rounded text-xs">
                    +{project.technologies.length - 4}
                  </span>
                )}
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex gap-3">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 text-sm font-medium transition-colors"
                    >
                      {locale === 'fr' ? 'Voir le site' : 'Live Demo'} ↗
                    </a>
                  )}
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-slate-600 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-300 text-sm font-medium transition-colors"
                    >
                      GitHub ↗
                    </a>
                  )}
                </div>
                
                <Link 
                  href={`/projects/${project.slug}` as '/projects'}
                  className="text-blue-600 dark:text-blue-400 font-medium hover:text-blue-800 dark:hover:text-blue-300 transition-colors text-sm"
                >
                  {locale === 'fr' ? 'Détails' : 'Details'} →
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>

      {projects.length === 0 && (
        <div className="text-center py-16">
          <h3 className="text-2xl font-semibold text-slate-600 dark:text-slate-400 mb-4">
            {locale === 'fr' ? 'Aucun projet pour le moment' : 'No projects yet'}
          </h3>
          <p className="text-slate-500 dark:text-slate-400">
            {locale === 'fr' 
              ? 'Revenez bientôt pour voir mes projets !' 
              : 'Check back soon to see my projects!'
            }
          </p>
        </div>
      )}
    </div>
  );
}