import { createClient } from '@sanity/client';
import { groupQuery, parseGroups } from './group.ts';
import { draftGroups } from './group-drafts.ts';
import { isDemo } from './resources.ts';

const isProduction = process.env.VERCEL_ENV === 'production';

async function loadGroups() {
  let published: unknown[] = [];
  if (!isDemo) {
    const projectId = import.meta.env.SANITY_STUDIO_PROJECT_ID;
    const dataset = import.meta.env.SANITY_STUDIO_DATASET;
    if (!projectId || !dataset) throw new Error('Set SANITY_STUDIO_PROJECT_ID and SANITY_STUDIO_DATASET before building CMS content.');
    const client = createClient({
      projectId, dataset, apiVersion: '2026-10-22',
      useCdn: false, perspective: 'published',
      token: import.meta.env.SANITY_READ_TOKEN || undefined,
    });
    published = await client.fetch(groupQuery);
  }
  // Production lists only what is published in Sanity. Previews fall back to
  // the labeled draft list until the first groups are published.
  if (published.length || isProduction) return { groups: parseGroups(published), isDraft: false };
  return { groups: parseGroups(draftGroups), isDraft: true };
}

export const groupsSnapshot = loadGroups();
