import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { site, links } from '../data/site';
import { skillGroups } from '../data/skills';
import { getProjects } from '../lib/projects';
import { withBase } from '../lib/url';

const statusLabels = {
  active: 'Active',
  ongoing: 'Ongoing',
  superseded: 'Superseded',
  decommissioned: 'Decommissioned',
} as const;

export const GET: APIRoute = async ({ site: siteUrl }) => {
  const origin = siteUrl ?? new URL('https://jayetan.github.io');
  const absolute = (path: string) => new URL(withBase(path), origin).href;

  const work = (await getCollection('work')).sort((a, b) => a.data.order - b.data.order);
  const projects = getProjects();

  const caseStudies = work
    .map((entry) => {
      const page = absolute(`/work/${entry.id}/`);
      const markdown = absolute(`/work/${entry.id}.md`);
      return `- [${entry.data.title}](${page}): ${entry.data.summary} Markdown: ${markdown}`;
    })
    .join('\n');

  const archive = projects
    .map((project) => {
      const link = project.caseStudy
        ? ` Case study: ${absolute(`/work/${project.caseStudy}/`)}`
        : project.url
          ? ` URL: ${project.url}`
          : '';
      return `- ${project.name} (${project.year}, ${statusLabels[project.status]}): ${project.summary}${link}`;
    })
    .join('\n');

  const skills = skillGroups
    .map((group) => `- ${group.group}: ${group.skills.join(', ')}`)
    .join('\n');

  const body = `# ${site.name} — Senior Software Engineer

> ${site.description}

${site.name} is a senior software engineer based in ${site.location}, working on WordPress
platforms, full-stack web applications, automation, and agentic AI.

## Contact

- Email: ${site.email}
- GitHub: ${links.github}
- LinkedIn: ${links.linkedin}
- GitLab: ${links.gitlab}
- Resume (PDF): ${absolute(links.resume)}

## Pages

- [Home](${absolute('/')}): profile, work (case studies and the project archive), skills,
  experience, and contact.
- [Work archive](${absolute('/#archive')}): past projects with honest status labels.

## Case studies

${caseStudies}

## Project archive

${archive}

## Skills

${skills}

## About

I'm a senior software engineer with 12+ years of experience, specializing in WordPress
architecture and the tooling around it: reusable starter themes, ACF-powered blocks, CI/CD, and
end-to-end testing. I also build full-stack applications with React, Next.js, and SvelteKit, and
agentic AI applications with LangChain and LangGraph.

I lead technical decisions, review code, and mentor junior developers on a small agency team. I
like turning repetitive work into reliable automation.

## Notes for agents

- Content is static HTML; no JavaScript is required to read any page.
- Every page has a canonical URL, and case studies are also available as Markdown (linked above).
- Project statuses: Active (still my work), Ongoing (in progress), Superseded (changed or
  replaced since), or Decommissioned (shut down). Only active projects may link to an external
  URL; the status is shown so later changes are not mistaken for the original build.
- This file follows the llms.txt convention: https://llmstxt.org/
`;

  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
