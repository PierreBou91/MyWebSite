import { useTranslations, useLocale } from "next-intl";
import { Link } from "@/i18n/routing";
import { getBlogPosts, getProjects, getTranslatedStatus } from "@/lib/blog";

export default function Home() {
  const t = useTranslations("HomePage");
  const tCommon = useTranslations("Common");
  const locale = useLocale();

  const recentPosts = getBlogPosts(locale).slice(0, 2);
  const featuredProjects = getProjects(locale).slice(0, 3);

  return (
    <div className="container mx-auto px-4 py-16">
      <div className="text-center max-w-4xl mx-auto animate-fade-in">
        <h1 className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-blue-600 gradient-animated bg-clip-text text-transparent mb-6 animate-float">
          {t("title")}
        </h1>
        <p
          className="text-xl md:text-2xl text-slate-600 dark:text-slate-300 mb-8 max-w-2xl mx-auto opacity-0 animate-fade-in"
          style={{ animationDelay: "0.3s", animationFillMode: "forwards" }}
        >
          {t("subtitle")}
        </p>
        <Link
          href="/projects"
          className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-8 rounded-full text-lg transition-all duration-300 transform hover:scale-105 hover:shadow-lg opacity-0 animate-fade-in hover-lift"
          style={{ animationDelay: "0.6s", animationFillMode: "forwards" }}
        >
          {t("cta")}
        </Link>
      </div>

      <section className="mt-24">
        <h2 className="text-3xl font-bold text-center mb-16 text-slate-800 dark:text-slate-200">
          {t("featuredProjects")}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredProjects.map((project, index) => (
            <div
              key={project.slug}
              className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-sm rounded-lg shadow-lg p-6 hover:shadow-xl transition-all duration-300 border border-slate-200/50 dark:border-slate-700/50 hover-lift opacity-0 animate-fade-in"
              style={{
                animationDelay: `${0.9 + index * 0.2}s`,
                animationFillMode: "forwards",
              }}
            >
              <div className="flex items-center justify-between mb-4">
                <span
                  className={`px-3 py-1 rounded-full text-xs font-medium ${
                    project.status === "completed"
                      ? "bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400"
                      : project.status === "in-development"
                      ? "bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400"
                      : project.status === "active"
                      ? "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400"
                      : "bg-slate-100 text-slate-800 dark:bg-slate-700 dark:text-slate-300"
                  }`}
                >
                  {getTranslatedStatus(project.status, locale)}
                </span>
              </div>
              <h3 className="text-xl font-semibold mb-3 text-slate-800 dark:text-slate-200">
                {project.title}
              </h3>
              <p className="text-slate-600 dark:text-slate-400 mb-4 line-clamp-3">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-2 mb-4">
                {project.technologies.slice(0, 3).map((tech) => (
                  <span
                    key={tech}
                    className="px-2 py-1 bg-blue-100 dark:bg-blue-900/20 text-blue-800 dark:text-blue-300 rounded text-xs"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <Link
                href={`/projects/${project.slug}` as "/projects"}
                className="text-blue-600 dark:text-blue-400 font-medium hover:text-blue-800 dark:hover:text-blue-300 transition-colors"
              >
                {tCommon("viewProject")} →
              </Link>
            </div>
          ))}
        </div>
        <div className="text-center mt-12">
          <Link
            href="/projects"
            className="inline-block bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 font-medium py-3 px-6 rounded-lg transition-colors duration-300"
          >
            {tCommon("viewAllProjects")}
          </Link>
        </div>
      </section>

      <section className="mt-24">
        <h2 className="text-3xl font-bold text-center mb-16 text-slate-800 dark:text-slate-200">
          {t("recentPosts")}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {recentPosts.map((post, index) => (
            <div
              key={post.slug}
              className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-sm rounded-lg shadow-lg p-6 hover:shadow-xl transition-all duration-300 border border-slate-200/50 dark:border-slate-700/50 hover-lift opacity-0 animate-fade-in"
              style={{
                animationDelay: `${1.5 + index * 0.2}s`,
                animationFillMode: "forwards",
              }}
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex flex-wrap gap-1">
                  {post.categories.slice(0, 2).map((category) => (
                    <span
                      key={category}
                      className="px-3 py-1 bg-purple-100 dark:bg-purple-900/20 text-purple-800 dark:text-purple-300 rounded-full text-xs font-medium"
                    >
                      {category}
                    </span>
                  ))}
                </div>
                <time className="text-sm text-slate-500 dark:text-slate-400">
                  {new Date(post.date).toLocaleDateString(
                    locale === "fr" ? "fr-FR" : "en-US"
                  )}
                </time>
              </div>
              <h3 className="text-xl font-semibold mb-3 text-slate-800 dark:text-slate-200">
                {post.title}
              </h3>
              <p className="text-slate-600 dark:text-slate-400 mb-4 line-clamp-3">
                {post.description}
              </p>
              <div className="flex flex-wrap gap-2 mb-4">
                {post.tags.slice(0, 3).map((tag) => (
                  <span
                    key={tag}
                    className="px-2 py-1 bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 rounded text-xs"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <Link
                href={`/blog/${post.slug}` as "/blog"}
                className="text-blue-600 dark:text-blue-400 font-medium hover:text-blue-800 dark:hover:text-blue-300 transition-colors"
              >
                {tCommon("readMore")} →
              </Link>
            </div>
          ))}
        </div>
        <div className="text-center mt-12">
          <Link
            href="/blog"
            className="inline-block bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 font-medium py-3 px-6 rounded-lg transition-colors duration-300"
          >
            {tCommon("viewAllPosts")}
          </Link>
        </div>
      </section>
    </div>
  );
}
