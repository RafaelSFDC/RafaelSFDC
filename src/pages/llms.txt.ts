import { buildLlmsIndex } from '@/lib/llms';
import { getSiteUrl } from '@/lib/seo';

export function GET(): Response {
  const siteUrl = getSiteUrl(import.meta.env.PUBLIC_APP_URL);
  const body = buildLlmsIndex(siteUrl, 'en');
  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
