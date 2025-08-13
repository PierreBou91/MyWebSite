import fs from "fs";
import path from "path";
import matter from "gray-matter";

const contentDirectory = path.join(process.cwd(), "src/content");

export interface BlogPost {
  slug: string;
  title: string;
  description: string;
  date: string;
  categories: string[];
  tags: string[];
  author: string;
  content: string;
  locale: string;
}

export interface Project {
  slug: string;
  title: string;
  description: string;
  date: string;
  status: "active" | "completed" | "in-development" | "archived";
  categories: string[];
  technologies: string[];
  liveUrl?: string;
  githubUrl?: string;
  content: string;
  locale: string;
}

function getContentFiles(type: "blog" | "projects", locale: string): string[] {
  const contentPath = path.join(contentDirectory, type, locale);

  if (!fs.existsSync(contentPath)) {
    return [];
  }

  return fs.readdirSync(contentPath).filter((name) => name.endsWith(".md"));
}

// Helper function for translating status values
export function getTranslatedStatus(status: string, locale: string): string {
  const statusTranslations: Record<string, Record<string, string>> = {
    en: {
      "active": "Active",
      "completed": "Completed", 
      "in-development": "In Development",
      "archived": "Archived"
    },
    fr: {
      "active": "Actif",
      "completed": "Terminé",
      "in-development": "En développement", 
      "archived": "Archivé"
    }
  };

  return statusTranslations[locale]?.[status] || statusTranslations.en[status] || status;
}

function parseContentFile(filePath: string, slug: string, locale: string) {
  const fileContents = fs.readFileSync(filePath, "utf8");
  const { data, content } = matter(fileContents);

  // Handle categories array, with backward compatibility for single category
  const categories = data.categories || (data.category ? [data.category] : []);

  return {
    slug,
    ...data,
    categories,
    content,
    locale,
  };
}

export function getBlogPosts(locale: string): BlogPost[] {
  const files = getContentFiles("blog", locale);

  const posts = files
    .map((name) => {
      const slug = name.replace(/\.md$/, "");
      const filePath = path.join(contentDirectory, "blog", locale, name);
      return parseContentFile(filePath, slug, locale) as BlogPost;
    })
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  return posts;
}

export function getBlogPost(slug: string, locale: string): BlogPost | null {
  try {
    const filePath = path.join(contentDirectory, "blog", locale, `${slug}.md`);
    return parseContentFile(filePath, slug, locale) as BlogPost;
  } catch {
    return null;
  }
}

export function getProjects(locale: string): Project[] {
  const files = getContentFiles("projects", locale);

  const projects = files
    .map((name) => {
      const slug = name.replace(/\.md$/, "");
      const filePath = path.join(contentDirectory, "projects", locale, name);
      return parseContentFile(filePath, slug, locale) as Project;
    })
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  return projects;
}

export function getProject(slug: string, locale: string): Project | null {
  try {
    const filePath = path.join(
      contentDirectory,
      "projects",
      locale,
      `${slug}.md`
    );
    return parseContentFile(filePath, slug, locale) as Project;
  } catch {
    return null;
  }
}
