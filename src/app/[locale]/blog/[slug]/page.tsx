import { notFound } from 'next/navigation';
import { Link } from '@/i18n/routing';
import { getBlogPost, getBlogPosts } from '@/lib/blog';
import { Markdown } from '@/components/ui/Markdown';

interface BlogPostPageProps {
  params: Promise<{
    slug: string;
    locale: string;
  }>;
}

export async function generateStaticParams() {
  const enPosts = getBlogPosts('en');
  const frPosts = getBlogPosts('fr');
  
  return [
    ...enPosts.map(post => ({ slug: post.slug, locale: 'en' })),
    ...frPosts.map(post => ({ slug: post.slug, locale: 'fr' }))
  ];
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug, locale } = await params;
  const post = getBlogPost(slug, locale);

  if (!post) {
    notFound();
  }


  return (
    <div className="container mx-auto px-4 py-16">
      <div className="max-w-4xl mx-auto">
        {/* Back to blog */}
        <Link 
          href="/blog"
          className="inline-flex items-center text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 transition-colors mb-8"
        >
          ← {locale === 'fr' ? 'Retour au blog' : 'Back to blog'}
        </Link>


        {/* Article Header */}
        <header className="mb-12">
          <div className="flex items-center gap-4 mb-6 flex-wrap">
            {post.categories.map((category) => (
              <span key={category} className="px-3 py-1 bg-purple-100 dark:bg-purple-900/20 text-purple-800 dark:text-purple-300 rounded-full text-sm font-medium">
                {category}
              </span>
            ))}
            <time className="text-slate-500 dark:text-slate-400">
              {new Date(post.date).toLocaleDateString(locale === 'fr' ? 'fr-FR' : 'en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric'
              })}
            </time>
          </div>
          
          <h1 className="text-4xl md:text-5xl font-bold text-slate-800 dark:text-slate-200 mb-4 leading-tight">
            {post.title}
          </h1>
          
          <p className="text-xl text-slate-600 dark:text-slate-300 mb-6">
            {post.description}
          </p>

          <div className="flex items-center justify-between border-t border-b border-slate-200 dark:border-slate-700 py-4">
            <div className="flex items-center gap-4">
              <span className="text-slate-700 dark:text-slate-300 font-medium">
                {locale === 'fr' ? 'Par' : 'By'} {post.author}
              </span>
            </div>
            
            <div className="flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <span key={tag} className="px-2 py-1 bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 rounded text-sm">
                  #{tag}
                </span>
              ))}
            </div>
          </div>
        </header>

        {/* Article Content */}
        <article className="prose prose-slate dark:prose-invert prose-lg max-w-none">
          <Markdown content={post.content} />
        </article>

        {/* Article Footer */}
        <footer className="mt-16 pt-8 border-t border-slate-200 dark:border-slate-700">
          <div className="flex justify-between items-center">
            <Link 
              href="/blog"
              className="text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 transition-colors"
            >
              ← {locale === 'fr' ? 'Tous les articles' : 'All posts'}
            </Link>
            
            <div className="text-right">
              <p className="text-slate-600 dark:text-slate-400 text-sm">
                {locale === 'fr' ? 'Publié le' : 'Published on'} {new Date(post.date).toLocaleDateString(locale === 'fr' ? 'fr-FR' : 'en-US')}
              </p>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}