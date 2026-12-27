import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { flattenNav } from '../data/nav';
import { llmsUrl, mdxToCleanMarkdown, renderModifiersMarkdown } from '../utils/llms';

export const GET: APIRoute = async ({ site }) => {
  const docs = await getCollection('docs');
  const byId = new Map(docs.map((d) => [d.id, d]));

  const sections: string[] = [
    '# Elegance UI: Complete Documentation (llms-full.txt)',
    '',
    `> Full plain-Markdown handbook (${docs.length} guides) plus all chained View Modifiers for Elegance UI.`,
    `> For smaller per-topic fetches, start from ${llmsUrl(site, 'llms.txt')}.`,
    '',
  ];

  for (const navItem of flattenNav()) {
    const entry = byId.get(navItem.slug);
    if (!entry) continue;
    sections.push('---');
    sections.push('');
    sections.push(
      mdxToCleanMarkdown(
        entry.id,
        entry.data.title,
        entry.data.description,
        entry.body || '',
        site,
      ),
    );
  }

  sections.push('---');
  sections.push('');
  sections.push(renderModifiersMarkdown(site));

  return new Response(sections.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
