import { defineField, defineType } from 'sanity';
import { days, groupTypes, lifeStages, statuses } from '../src/lib/group';

export const group = defineType({
  name: 'group', title: 'Open group', type: 'document',
  description: 'One card in the public group finder. Everything here is public. Rough areas only, never an address; leaders share exact locations privately.',
  fields: [
    defineField({ name: 'name', type: 'string', validation: rule => rule.required() }),
    defineField({ name: 'slug', type: 'slug', options: { source: 'name' }, validation: rule => rule.required() }),
    defineField({ name: 'listed', title: 'Show in the group finder', type: 'boolean', initialValue: true, description: 'Turn off to hide the card without deleting it, for example between semesters.' }),
    defineField({ name: 'status', type: 'string', initialValue: 'open', options: { list: statuses.map(s => ({ title: s.title, value: s.id })), layout: 'radio' }, validation: rule => rule.required() }),
    defineField({ name: 'statusNote', title: 'Status note', type: 'string', description: 'Optional, for example "Relaunching in Spring 2027". Shown on full or paused cards.' }),
    defineField({ name: 'type', title: 'Group type', type: 'string', options: { list: groupTypes.map(t => ({ title: t.title, value: t.id })) }, validation: rule => rule.required() }),
    defineField({ name: 'leaders', type: 'string', description: 'As it should appear, for example "Aaron & Minette McGeehon".', validation: rule => rule.required() }),
    defineField({ name: 'day', title: 'Meeting day', type: 'string', options: { list: [...days] }, validation: rule => rule.required() }),
    defineField({ name: 'rhythm', type: 'string', description: 'For example "Weekly" or "Every other week".', validation: rule => rule.required() }),
    defineField({ name: 'time', type: 'string', description: 'For example "7:00–8:30pm".', validation: rule => rule.required() }),
    defineField({ name: 'area', title: 'Area (town)', type: 'string', description: 'The town used by the Area filter, for example "Broomfield".', validation: rule => rule.required() }),
    defineField({ name: 'areaDetail', title: 'Area detail', type: 'string', description: 'Optional rough area, for example "North Thornton". Never a street address or a cross-street near a home.' }),
    defineField({ name: 'lifeStages', title: 'Life stage', type: 'array', of: [{ type: 'string' }], options: { list: lifeStages.map(s => ({ title: s.title, value: s.id })), layout: 'grid' }, validation: rule => rule.required().min(1) }),
    defineField({ name: 'ages', type: 'string', description: 'Optional, for example "Men 16+" or "20s and 30s".' }),
    defineField({ name: 'description', type: 'text', rows: 4, description: '2–4 sentences. Leader-written is best. No addresses, phone numbers, or internal notes.', validation: rule => rule.required().max(900) }),
    defineField({ name: 'startDate', title: 'Start date', type: 'date' }),
    defineField({ name: 'joinUrl', title: 'Join link (Church Center)', type: 'url', description: 'The group’s own Church Center page. Planning Center handles the request to join.', validation: rule => rule.required().uri({ scheme: ['https'] }) }),
    defineField({ name: 'order', title: 'Order within its type', type: 'number', validation: rule => rule.integer() }),
  ],
  orderings: [{ title: 'Type, then order', name: 'typeOrder', by: [{ field: 'type', direction: 'asc' }, { field: 'order', direction: 'asc' }] }],
  preview: { select: { title: 'name', subtitle: 'status' } },
});
