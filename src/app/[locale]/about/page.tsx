import { useTranslations } from "next-intl";

export default function AboutPage() {
  const t = useTranslations("About");
  const tTech = useTranslations("Technologies");
  const tExp = useTranslations("Experience");

  const technologies = [
    {
      nameKey: "languages",
      name: tTech("languages"),
      items: ["Rust", "Go", "Python", "TypeScript", "Bash/Zsh"],
    },
    {
      nameKey: "cloudServices",
      name: tTech("cloudServices"),
      items: [
        "Supabase",
        "Railway",
        "Vercel",
        "Google Cloud Platform",
        "AWS",
        "Azure",
      ],
    },
    {
      nameKey: "tools",
      name: tTech("tools"),
      items: ["Docker", "Git", "Figma", "VS Code", "Terraform"],
    },
    {
      nameKey: "databases",
      name: tTech("databases"),
      items: ["PostgreSQL", "MongoDB", "MySQL", "SQLite"],
    },
    {
      nameKey: "frameworks",
      name: tTech("frameworks"),
      items: ["React", "Next.js", "Flutter"],
    },
    {
      nameKey: "interests",
      name: tTech("interests"),
      items: [
        tTech("systemsProgramming"),
        tTech("webDevelopment"),
        tTech("openSource"),
        tTech("fullStackDevelopment"),
        tTech("networking"),
        tTech("devOps"),
        tTech("operatingSystems"),
      ],
    },
  ];

  return (
    <div className="container mx-auto px-4 py-16">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-bold text-slate-800 dark:text-slate-200 mb-4">
            {t("title")}
          </h1>
          <p className="text-xl text-slate-600 dark:text-slate-300">
            {t("subtitle")}
          </p>
        </div>

        {/* Introduction */}
        <section className="mb-16">
          <div className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-sm rounded-lg p-8 shadow-lg border border-slate-200/50 dark:border-slate-700/50">
            <p className="text-lg text-slate-700 dark:text-slate-300 leading-relaxed mb-6">
              {t("intro")}
            </p>
            <p className="text-lg text-slate-700 dark:text-slate-300 leading-relaxed">
              {t("interests")}
            </p>
          </div>
        </section>

        {/* Skills & Technologies */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-slate-800 dark:text-slate-200 mb-8 text-center">
            {t("skills")}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {technologies.map((category) => (
              <div
                key={category.name}
                className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-sm rounded-lg p-6 shadow-lg border border-slate-200/50 dark:border-slate-700/50"
              >
                <h3 className="text-xl font-semibold text-slate-800 dark:text-slate-200 mb-4">
                  {category.name}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {category.items.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1 bg-blue-100 dark:bg-blue-900/20 text-blue-800 dark:text-blue-300 rounded-full text-sm"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Experience Timeline */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-slate-800 dark:text-slate-200 mb-8 text-center">
            {t("experience")}
          </h2>
          <div className="space-y-8">
            <div className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-sm rounded-lg p-6 shadow-lg border border-slate-200/50 dark:border-slate-700/50">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                <h3 className="text-xl font-semibold text-slate-800 dark:text-slate-200">
                  {tExp("freelanceFullStackDev")}
                </h3>
                <span className="text-slate-500 dark:text-slate-400 text-sm">
                  2024 - Present
                </span>
              </div>
              <p className="text-slate-600 dark:text-slate-400 mb-2">
                {tExp("emergenceTech")}
              </p>
              <p className="text-slate-700 dark:text-slate-300">
                {tExp("freelanceDescription")}
              </p>
            </div>

            <div className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-sm rounded-lg p-6 shadow-lg border border-slate-200/50 dark:border-slate-700/50">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                <h3 className="text-xl font-semibold text-slate-800 dark:text-slate-200">
                  {tExp("supportDeploymentDirector")}
                </h3>
                <span className="text-slate-500 dark:text-slate-400 text-sm">
                  2020 - 2024
                </span>
              </div>
              <p className="text-slate-600 dark:text-slate-400 mb-2">
                {tExp("milvue")}
              </p>
              <p className="text-slate-700 dark:text-slate-300">
                {tExp("milvueDescription")}
              </p>
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="text-center">
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg p-8 text-white">
            <h3 className="text-2xl font-bold mb-4">
              Let&apos;s Work Together
            </h3>
            <p className="text-blue-100 mb-6">
              I&apos;m always interested in new opportunities and exciting
              projects.
            </p>
            <a
              href="mailto:pierre@example.com"
              className="inline-block bg-white text-blue-600 font-semibold py-3 px-6 rounded-lg hover:bg-blue-50 transition-colors"
            >
              Get In Touch
            </a>
          </div>
        </section>
      </div>
    </div>
  );
}
