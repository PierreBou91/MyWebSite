import { notFound } from 'next/navigation';
import { Link } from '@/i18n/routing';
import { getProject, getProjects, getTranslatedStatus } from '@/lib/blog';
import { Markdown } from '@/components/ui/Markdown';

interface ProjectPageProps {
  params: Promise<{
    slug: string;
    locale: string;
  }>;
}

export async function generateStaticParams() {
  const enProjects = getProjects('en');
  const frProjects = getProjects('fr');
  
  return [
    ...enProjects.map(project => ({ slug: project.slug, locale: 'en' })),
    ...frProjects.map(project => ({ slug: project.slug, locale: 'fr' }))
  ];
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug, locale } = await params;
  const project = getProject(slug, locale);

  if (!project) {
    notFound();
  }


  const statusColors = {
    'completed': 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400',
    'in-development': 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400',
    'active': 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400',
    'archived': 'bg-slate-100 text-slate-800 dark:bg-slate-700 dark:text-slate-300'
  };

  return (
    <div className="container mx-auto px-4 py-16">
      <div className="max-w-4xl mx-auto">
        {/* Back to projects */}
        <Link 
          href="/projects"
          className="inline-flex items-center text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 transition-colors mb-8"
        >
          ← {locale === 'fr' ? 'Retour aux projets' : 'Back to projects'}
        </Link>


        {/* Project Header */}
        <header className="mb-12">
          <div className="flex items-center gap-4 mb-6 flex-wrap">
            <span className={`px-3 py-1 rounded-full text-sm font-medium ${statusColors[project.status as keyof typeof statusColors]}`}>
              {getTranslatedStatus(project.status, locale)}
            </span>
            {project.categories.map((category) => (
              <span key={category} className="px-3 py-1 bg-purple-100 dark:bg-purple-900/20 text-purple-800 dark:text-purple-300 rounded-full text-sm font-medium">
                {category}
              </span>
            ))}
            <time className="text-slate-500 dark:text-slate-400">
              {new Date(project.date).getFullYear()}
            </time>
          </div>
          
          <h1 className="text-4xl md:text-5xl font-bold text-slate-800 dark:text-slate-200 mb-4 leading-tight">
            {project.title}
          </h1>
          
          <p className="text-xl text-slate-600 dark:text-slate-300 mb-6">
            {project.description}
          </p>

          {/* Project Links */}
          <div className="flex gap-4 mb-8">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors"
              >
                {locale === 'fr' ? 'Voir le site' : 'Live Demo'} ↗
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white font-medium rounded-lg transition-colors"
              >
                GitHub ↗
              </a>
            )}
          </div>

          {/* Technologies */}
          <div className="border-t border-b border-slate-200 dark:border-slate-700 py-6">
            <h3 className="text-lg font-semibold text-slate-800 dark:text-slate-200 mb-3">
              {locale === 'fr' ? 'Technologies utilisées' : 'Technologies Used'}
            </h3>
            <div className="flex flex-wrap gap-3">
              {project.technologies.map((tech) => (
                <span key={tech} className="px-3 py-1 bg-blue-100 dark:bg-blue-900/20 text-blue-800 dark:text-blue-300 rounded-lg text-sm font-medium">
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </header>

        {/* Project Content */}
        <article className="prose prose-slate dark:prose-invert prose-lg max-w-none">
          <Markdown content={project.content} />
        </article>

        {/* Project Footer */}
        <footer className="mt-16 pt-8 border-t border-slate-200 dark:border-slate-700">
          <div className="flex justify-between items-center">
            <Link 
              href="/projects"
              className="text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 transition-colors"
            >
              ← {locale === 'fr' ? 'Tous les projets' : 'All projects'}
            </Link>
            
            <div className="text-right">
              <p className="text-slate-600 dark:text-slate-400 text-sm">
                {locale === 'fr' ? 'Créé en' : 'Created in'} {new Date(project.date).getFullYear()}
              </p>
              {(project.liveUrl || project.githubUrl) && (
                <div className="flex gap-4 mt-2">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 text-sm"
                    >
                      {locale === 'fr' ? 'Site web' : 'Website'} ↗
                    </a>
                  )}
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-slate-600 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-300 text-sm"
                    >
                      GitHub ↗
                    </a>
                  )}
                </div>
              )}
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}