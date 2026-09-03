import type { APIRoute } from 'astro';
import { commit } from '../version';

/**
 * Bare commit SHA, so `curl -s https://rileybudd.com/version.txt` is directly
 * comparable to `git rev-parse HEAD`. Richer detail lives at /version.json.
 */
export const GET: APIRoute = () =>
  new Response(`${commit}\n`, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      // Honoured by the dev server. In production the file is static, so the
      // Caddyfile sets no-store for this path.
      'Cache-Control': 'no-store',
    },
  });
