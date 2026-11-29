import { z } from 'zod';
import rawProjects from '../data/projects.json';

export const STATUSES = ['active', 'ongoing', 'superseded', 'decommissioned'] as const;
export const SIZES = ['large', 'medium', 'small'] as const;

export const projectSchema = z
  .object({
    id: z
      .string()
      .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'id must be kebab-case'),
    name: z.string().min(1),
    year: z.string().min(1),
    status: z.enum(STATUSES),
    size: z.enum(SIZES),
    summary: z.string().min(1).max(140),
    role: z.string().min(1).optional(),
    tags: z.array(z.string().min(1)).min(2).max(5),
    image: z.string().startsWith('/projects/').optional(),
    imageAlt: z.string().min(1).optional(),
    url: z.string().url().optional(),
    caseStudy: z.string().min(1).optional(),
    note: z.string().min(1).optional(),
  })
  .superRefine((project, ctx) => {
    if (project.image && !project.imageAlt) {
      ctx.addIssue({
        code: 'custom',
        path: ['imageAlt'],
        message: `"${project.id}" has an image; imageAlt is required.`,
      });
    }
    if (project.url && project.status !== 'active' && !isArchiveUrl(project.url)) {
      ctx.addIssue({
        code: 'custom',
        path: ['url'],
        message: `"${project.id}" has a url but status is "${project.status}". A url is only allowed when status is "active" or the url is a web.archive.org snapshot.`,
      });
    }
  });

export type Project = z.infer<typeof projectSchema>;

const projectsSchema = z.array(projectSchema).superRefine((projects, ctx) => {
  const seen = new Set<string>();
  for (const project of projects) {
    if (seen.has(project.id)) {
      ctx.addIssue({ code: 'custom', message: `Duplicate project id: "${project.id}".` });
    }
    seen.add(project.id);
  }
});

function isArchiveUrl(url: string): boolean {
  return /^https?:\/\/web\.archive\.org\//.test(url);
}

function yearStart(year: string): number {
  const match = year.match(/\d{4}/);
  return match ? Number(match[0]) : 0;
}

function sizeRank(size: Project['size']): number {
  return { large: 0, medium: 1, small: 2 }[size];
}

/**
 * Validates src/data/projects.json at build time and returns the archive order:
 * large first, then newest year first. Throws (failing the build) on bad data.
 */
export function getProjects(): Project[] {
  const result = projectsSchema.safeParse(rawProjects);
  if (!result.success) {
    const details = result.error.issues
      .map((issue) => `  - ${issue.path.join('.') || '(root)'}: ${issue.message}`)
      .join('\n');
    throw new Error(`Invalid src/data/projects.json:\n${details}`);
  }

  return [...result.data].sort(
    (a, b) =>
      sizeRank(a.size) - sizeRank(b.size) || yearStart(b.year) - yearStart(a.year),
  );
}
