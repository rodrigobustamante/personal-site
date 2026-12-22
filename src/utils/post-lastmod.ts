// Last-modified dates of the blog posts for the sitemap. Read from the files
// because astro.config runs before content collections are available.
import { readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';

/** `updateDate` of a post's frontmatter, or its `publishDate` when never updated. */
export const lastmodFromFrontmatter = (source: string): string | undefined => {
  const frontmatter = source.match(/^---\r?\n([\s\S]*?)\r?\n---/)?.[1] ?? '';
  const read = (key: string) => frontmatter.match(new RegExp(`^${key}:\\s*['"]?([^\\s'"#]+)`, 'm'))?.[1];
  const value = read('updateDate') ?? read('publishDate');
  return value && new Date(value).toISOString();
};

/** Maps each post's path (`/blog/en/my-post`) to its last-modified date. */
export const postLastmods = (postsDir: string): Map<string, string> => {
  const dates = new Map<string, string>();
  for (const file of readdirSync(postsDir, { recursive: true, encoding: 'utf8' })) {
    if (!/\.mdx?$/.test(file)) continue;
    const lastmod = lastmodFromFrontmatter(readFileSync(path.join(postsDir, file), 'utf8'));
    const slug = file
      .replace(/\.mdx?$/, '')
      .split(path.sep)
      .join('/');
    if (lastmod) dates.set(`/blog/${slug}`, lastmod);
  }
  return dates;
};
