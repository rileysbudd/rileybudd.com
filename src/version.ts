/**
 * Build provenance, resolved once when this module is first evaluated.
 *
 * Git metadata comes from environment variables first, because `.dockerignore`
 * keeps `.git` out of the image — inside the container there is no repository
 * to query. The Dockerfile accepts these as build args; see README.
 * Falling back to the local repo keeps `npm run dev` and bare-metal builds
 * accurate without any extra setup.
 */
import { execSync } from 'node:child_process';

function fromGit(args: string): string | null {
  try {
    const out = execSync(`git ${args}`, {
      stdio: ['ignore', 'pipe', 'ignore'],
    })
      .toString()
      .trim();
    return out || null;
  } catch {
    return null;
  }
}

export const commit =
  process.env.GIT_SHA?.trim() || fromGit('rev-parse HEAD') || 'unknown';

export const branch =
  process.env.GIT_BRANCH?.trim() ||
  fromGit('rev-parse --abbrev-ref HEAD') ||
  'unknown';

/** Distinguishes two builds of the same commit. */
export const buildId = process.env.BUILD_ID?.trim() || crypto.randomUUID();

export const builtAt = new Date().toISOString();
