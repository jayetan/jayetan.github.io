import type { APIRoute, GetStaticPaths } from 'astro';
import type { CollectionEntry } from 'astro:content';
import { getCollection } from 'astro:content';
import { withBase } from '../../lib/url';

export const getStaticPaths = (async () => {
  const work = await getCollection('work');
  return work.map((entry) => ({
    params: { slug: entry.id },
    props: { entry },
  }));
}) satisfies GetStaticPaths;

export const GET: APIRoute<{ entry: CollectionEntry<'work'> }> = ({ props, site }) => {
  const { entry } = props;
  const origin = site ?? new URL('https://jayetan.github.io');
  const page = new URL(withBase(`/work/${entry.id}/`), origin).href;
  const markdown = `# ${entry.data.title}

> ${entry.data.summary}

Status: ${entry.data.status} · Tags: ${entry.data.tags.join(', ')}

${entry.body ?? ''}

---

Source: ${page}
`;

  return new Response(markdown, {
    headers: { 'Content-Type': 'text/markdown; charset=utf-8' },
  });
};
