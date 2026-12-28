import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parseGroups } from '../src/lib/group.ts';
import { draftGroups } from '../src/lib/group-drafts.ts';

test('draft groups parse and sort open groups before paused ones', () => {
  const groups = parseGroups(draftGroups);
  assert.equal(groups.length, draftGroups.length);
  assert.equal(groups.at(-1)?.slug, 'run-club');
});

test('group finder rejects addresses, unlisted groups, and outside join links', () => {
  const first = draftGroups[0];
  assert.throws(() => parseGroups([{ ...first, areaDetail: '4061 E 129th Way' }]), /street address/);
  assert.throws(() => parseGroups([{ ...first, listed: false }]));
  assert.throws(() => parseGroups([{ ...first, joinUrl: 'https://example.com/join' }]));
  assert.throws(() => parseGroups([{ ...first, joinUrl: 'javascript:alert(1)' }]));
  assert.throws(() => parseGroups([first, first]), /Duplicate group slug/);
  assert.equal(parseGroups([{ ...first, areaDetail: 'North Broomfield' }]).length, 1);
});
