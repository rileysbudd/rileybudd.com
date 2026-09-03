import type { APIRoute } from 'astro';
import { commit, branch, buildId, builtAt } from '../version';

/** Full build provenance. Delete this file if /version.txt is enough. */
export const GET: APIRoute = () =>
  new Response(
    JSON.stringify({ commit, branch, buildId, builtAt }, null, 2) + '\n',
    {
      headers: {
        'Content-Type': 'application/json; charset=utf-8',
        'Cache-Control': 'no-store',
      },
    },
  );
