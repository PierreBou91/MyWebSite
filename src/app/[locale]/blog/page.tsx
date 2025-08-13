import {useTranslations, useLocale} from 'next-intl';
import { Link } from '@/i18n/routing';
import { getBlogPosts } from '@/lib/blog';

export default function BlogPage() {
  const tCommon = useTranslations('Common');
  const locale = useLocale();
  
  const posts = getBlogPosts(locale);
  const categories = [...new Set(posts.flatMap(post => post.categories))];

  return (
    <div className="container mx-auto px-4 py-16">
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-6xl font-bold text-slate-800 dark:text-slate-200 mb-4">
          Blog
        </h1>
        <p className="text-xl text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
          {locale === 'fr' 
            ? "Mes réflexions sur le développement, la technologie et plus encore"
            : "My thoughts on development, technology, and more"
          }
        </p>
      </div>

      {/* Categories */}
      <div className="flex flex-wrap justify-center gap-4 mb-12">
        {categories.map((category) => (
          <span key={category} className="px-4 py-2 bg-blue-100 dark:bg-blue-900/20 text-blue-800 dark:text-blue-300 rounded-full text-sm font-medium">
            {category}
          </span>
        ))}
      </div>

      {/* Blog Posts Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {posts.map((post) => (
          <article key={post.slug} className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-sm rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 border border-slate-200/50 dark:border-slate-700/50 overflow-hidden">
            <div className="p-6">
              <div className="flex items-center justify-between mb-3">
                <div className="flex flex-wrap gap-1">
                  {post.categories.slice(0, 2).map((category) => (
                    <span key={category} className="px-3 py-1 bg-purple-100 dark:bg-purple-900/20 text-purple-800 dark:text-purple-300 rounded-full text-xs font-medium">
                      {category}
                    </span>
                  ))}
                </div>
                <time className="text-sm text-slate-500 dark:text-slate-400">
                  {new Date(post.date).toLocaleDateString(locale === 'fr' ? 'fr-FR' : 'en-US')}
                </time>
              </div>
              
              <h2 className="text-xl font-semibold mb-3 text-slate-800 dark:text-slate-200 leading-tight">
                <Link href={`/blog/${post.slug}` as '/blog'} className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                  {post.title}
                </Link>
              </h2>
              
              <p className="text-slate-600 dark:text-slate-400 mb-4 line-clamp-3">
                {post.description}
              </p>
              
              <div className="flex flex-wrap gap-2 mb-4">
                {post.tags.slice(0, 3).map((tag) => (
                  <span key={tag} className="px-2 py-1 bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 rounded text-xs">
                    #{tag}
                  </span>
                ))}
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-500 dark:text-slate-400">
                  {locale === 'fr' ? 'Par' : 'By'} {post.author}
                </span>
                <Link 
                  href={`/blog/${post.slug}` as '/blog'}
                  className="text-blue-600 dark:text-blue-400 font-medium hover:text-blue-800 dark:hover:text-blue-300 transition-colors text-sm"
                >
                  {tCommon('readMore')} →
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>

      {posts.length === 0 && (
        <div className="text-center py-16">
          <h3 className="text-2xl font-semibold text-slate-600 dark:text-slate-400 mb-4">
            {locale === 'fr' ? 'Aucun article pour le moment' : 'No posts yet'}
          </h3>
          <p className="text-slate-500 dark:text-slate-400">
            {locale === 'fr' 
              ? 'Revenez bientôt pour du nouveau contenu !' 
              : 'Check back soon for new content!'
            }
          </p>
        </div>
      )}
    </div>
  );
}