import { test } from 'node:test';
import assert from 'node:assert/strict';
import { lastmodFromFrontmatter } from './post-lastmod.ts';

test('uses updateDate when the post has been updated', () => {
  const source = '---\npublishDate: 2025-03-12T00:00:00Z\nupdateDate: 2026-10-12T00:00:00Z\n---\nBody';
  assert.equal(lastmodFromFrontmatter(source), '2026-10-12T00:00:00.000Z');
});

test('falls back to publishDate', () => {
  assert.equal(lastmodFromFrontmatter('---\npublishDate: 2025-03-12\n---\nBody'), '2025-03-12T00:00:00.000Z');
});

test('ignores dates outside the frontmatter', () => {
  assert.equal(lastmodFromFrontmatter('---\ntitle: Hi\n---\nupdateDate: 2026-10-12'), undefined);
});
