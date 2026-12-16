import { z } from 'zod';

// Filter vocabularies. Sanity offers the same lists, so the finder's filters
// and the editing form never drift apart.
export const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'] as const;
export const groupTypes = [
  { id: 'city-group', title: 'City Groups', description: 'Gatherings in homes and local spaces around the weekend message.' },
  { id: 'collective', title: 'Men’s & Women’s Collectives', description: 'Nights for men and for women to connect and go deeper with God.' },
  { id: 'class', title: 'Classes', description: 'Studies with a start and an end, like Planted.' },
] as const;
export const lifeStages = [
  { id: 'young-adults', title: 'Young adults' },
  { id: 'adults', title: 'Adults' },
  { id: 'families', title: 'Kids welcome' },
  { id: 'men', title: 'Men' },
  { id: 'women', title: 'Women' },
] as const;
export const statuses = [
  { id: 'open', title: 'Open to join' },
  { id: 'full', title: 'Full for now' },
  { id: 'paused', title: 'Paused' },
] as const;

const secureUrl = z.url().refine((url) => new URL(url).protocol === 'https:', 'Use an HTTPS URL.');
// Join links go to Church Center, where Planning Center handles the request to join.
const churchCenterUrl = secureUrl.refine((url) => new URL(url).hostname === 'goldencitychurchco.churchcenter.com', 'Join links must go to Golden City Church Center.');

export const groupSchema = z.object({
  name: z.string().trim().min(1),
  slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  type: z.enum(groupTypes.map(t => t.id) as [string, ...string[]]),
  leaders: z.string().trim().min(1),
  day: z.enum(days),
  rhythm: z.string().trim().min(1),
  time: z.string().trim().min(1),
  area: z.string().trim().min(1),
  areaDetail: z.string().trim().nullish(),
  lifeStages: z.array(z.enum(lifeStages.map(s => s.id) as [string, ...string[]])).min(1),
  ages: z.string().trim().nullish(),
  description: z.string().trim().min(1).max(900),
  startDate: z.iso.date().nullish(),
  status: z.enum(statuses.map(s => s.id) as [string, ...string[]]),
  statusNote: z.string().trim().nullish(),
  joinUrl: churchCenterUrl,
  order: z.number().int().nullish(),
  listed: z.literal(true),
});
export type Group = z.infer<typeof groupSchema>;

// Street numbers in an area line almost always mean an address, which the
// ministry never publishes ("rough locations only", DEC-051).
const addressPattern = /\b\d{3,5}\s+[NSEW]?\.?\s*[A-Za-z]/;

export function parseGroups(input: unknown): Group[] {
  const groups = z.array(groupSchema).parse(input);
  const slugs = new Set<string>();
  for (const group of groups) {
    if (slugs.has(group.slug)) throw new Error(`Duplicate group slug: ${group.slug}`);
    slugs.add(group.slug);
    for (const text of [group.area, group.areaDetail ?? '']) {
      if (addressPattern.test(text)) throw new Error(`${group.name}: the area looks like a street address. Show a rough area only.`);
    }
  }
  const statusRank = (g: Group) => g.status === 'open' ? 0 : g.status === 'full' ? 1 : 2;
  const typeRank = (g: Group) => groupTypes.findIndex(t => t.id === g.type);
  return groups.sort((a, b) => statusRank(a) - statusRank(b) || typeRank(a) - typeRank(b) || (a.order ?? 99) - (b.order ?? 99) || a.name.localeCompare(b.name));
}

export const groupQuery = `*[_type == "group" && listed == true] {
  name, "slug": slug.current, type, leaders, day, rhythm, time, area, areaDetail,
  lifeStages, ages, description, startDate, status, statusNote, joinUrl, order, listed
}`;

export function label<T extends { id: string; title: string }>(list: readonly T[], id: string) {
  return list.find(item => item.id === id)?.title ?? id;
}
