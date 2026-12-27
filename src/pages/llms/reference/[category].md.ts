import type { APIRoute, GetStaticPaths } from 'astro';
import { API_REF } from '../../../data/api';
import { renderCategoryMarkdown } from '../../../utils/llms';

export const getStaticPaths: GetStaticPaths = async () => {
  return API_REF.categories.map((cat) => ({
    params: { category: cat.id },
  }));
};

export const GET: APIRoute = async ({ params, site }) => {
  const category = String(params.category || '');
  const markdown = renderCategoryMarkdown(category, site);

  return new Response(markdown, {
    headers: { 'Content-Type': 'text/markdown; charset=utf-8' },
  });
};
