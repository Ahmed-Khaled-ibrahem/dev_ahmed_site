import fs from "node:fs";
import path from "node:path";
import { cache } from "react";
import { projectSchema, type ProjectContent } from "./project-schema";

/** A validated project. Image fields hold public URLs such as /projects/<slug>/icon.png. */
export type Project = ProjectContent & { slug: string };

const PROJECTS_DIR = path.join(process.cwd(), "content/projects");
const PUBLIC_DIR = path.join(process.cwd(), "public");
const SLUG_PATTERN = /^[a-z0-9]+(-[a-z0-9]+)*$/;

/**
 * All projects, sorted by `order` and then by name.
 * Reads are synchronous on purpose: Next.js then treats them as static content.
 */
export const getProjects = cache((): Project[] => {
  const files = fs
    .readdirSync(PROJECTS_DIR)
    .filter((file) => file.endsWith(".json"));

  const errors: string[] = [];
  const projects = files.flatMap((file) => readProject(file, errors) ?? []);

  if (files.length === 0) {
    errors.push("content/projects: add at least one project file");
  }
  // Report every problem at once instead of one per build.
  if (errors.length > 0) {
    throw new Error(`Invalid project content:\n  - ${errors.join("\n  - ")}`);
  }

  return projects.sort(
    (a, b) => a.order - b.order || a.name.localeCompare(b.name),
  );
});

export function getProject(slug: string): Project | undefined {
  return getProjects().find((project) => project.slug === slug);
}

/** The projects before and after this one, in the same order as the home page. */
export function getNeighbours(slug: string) {
  const projects = getProjects();
  const index = projects.findIndex((project) => project.slug === slug);
  return { previous: projects[index - 1], next: projects[index + 1] };
}

/** Reads one file. Problems are added to `errors` as "file → field: message". */
function readProject(file: string, errors: string[]): Project | undefined {
  const slug = file.replace(/\.json$/, "");
  const fileErrors: string[] = [];
  const report = (field: string, message: string) =>
    fileErrors.push(`content/projects/${file} → ${field}: ${message}`);

  if (!SLUG_PATTERN.test(slug)) {
    report("file name", "use only lowercase letters, numbers and dashes");
  }

  let project: Project | undefined;
  try {
    const json = JSON.parse(
      fs.readFileSync(path.join(PROJECTS_DIR, file), "utf8"),
    );
    const result = projectSchema.safeParse(json);

    if (result.success) {
      project = withImageUrls({ ...result.data, slug }, report);
    } else {
      for (const issue of result.error.issues) {
        report(issue.path.join(".") || "(top level)", issue.message);
      }
    }
  } catch (error) {
    report("(whole file)", `not valid JSON. ${(error as Error).message}`);
  }

  errors.push(...fileErrors);
  return project;
}

/** Turns image file names into public URLs and reports files that do not exist. */
function withImageUrls(
  project: Project,
  report: (field: string, message: string) => void,
): Project {
  const folder = `/projects/${project.slug}`;
  const folderPath = path.join(PUBLIC_DIR, folder);
  // Compare exact names: macOS ignores upper/lower case, the Linux host does not.
  const existing = fs.existsSync(folderPath) ? fs.readdirSync(folderPath) : [];

  const toUrl = (field: string, fileName: string) => {
    if (!existing.includes(fileName)) {
      report(field, `image not found at public${folder}/${fileName}`);
    }
    return `${folder}/${fileName}`;
  };

  return {
    ...project,
    icon: toUrl("icon", project.icon),
    cover: project.cover && toUrl("cover", project.cover),
    screenshots: project.screenshots.map((screenshot, index) => ({
      ...screenshot,
      src: toUrl(`screenshots.${index}.src`, screenshot.src),
    })),
  };
}
