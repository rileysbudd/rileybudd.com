import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Essays are markdown files in src/content/essays/, one file per essay,
// filename becomes the slug (/essays/<filename>). The schema is the
// contract: a file that violates it fails the build instead of shipping
// broken. See AGENTS.md for why content lives in the repo, not a CMS.
const essays = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/essays' }),
  schema: z.object({
    title: z.string(),
    // Used on the index page and as the meta/OG description. Required so
    // every essay has one; relax to .optional() if that gets annoying.
    description: z.string(),
    // Plain string while there is one author. If contributors arrive, this
    // becomes a reference() to an authors collection.
    author: z.string(),
    publishedDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    tags: z.array(z.string()).default([]),
    // Drafts are excluded from the build entirely, preview included.
    // Flip to false (or remove) to publish.
    // Social preview image: 1200x630 JPG under public/images/og/.
    image: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

// Work pieces mirror essays: MDX files in src/content/work/, filename
// becomes the slug (/work/<filename>). MDX matters here — a work page
// can embed interactive components (simulations, charts) in prose.
const work = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/work' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    publishedDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    tags: z.array(z.string()).default([]),
    // Work is curated, not chronological: lower order sorts first on
    // the index. Date breaks ties.
    order: z.number().default(0),
    // Social preview image: 1200x630 JPG under public/images/og/.
    image: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { essays, work };
