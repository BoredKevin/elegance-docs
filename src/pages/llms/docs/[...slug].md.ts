import type { APIRoute, GetStaticPaths } from 'astro';
import { getCollection } from 'astro:content';
import { mdxToCleanMarkdown } from '../../../utils/llms';

export const getStaticPaths: GetStaticPaths = async () => {
  const docs = await getCollection('docs');
  return docs.map((entry) => ({
    params: { slug: entry.id },
    props: { entry },
  }));
};

export const GET: APIRoute = async ({ props, site }) => {
  const entry = props.entry as {
    id: string;
    data: { title: string; description: string };
    body?: string;
  };
  const markdown = mdxToCleanMarkdown(
    entry.id,
    entry.data.title,
    entry.data.description,
    entry.body || '',
    site,
  );

  return new Response(markdown, {
    headers: { 'Content-Type': 'text/markdown; charset=utf-8' },
  });
};
