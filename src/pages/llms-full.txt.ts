import type { APIRoute } from 'astro';
import { buildLlmsFull } from '@/lib/llms';
import { getSiteUrl } from '@/lib/seo';

export const GET: APIRoute = ({ site }) => {
  const siteUrl = getSiteUrl(site?.toString() ?? import.meta.env.PUBLIC_APP_URL);
  const body = buildLlmsFull(siteUrl);
  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
