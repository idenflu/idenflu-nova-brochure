import fs from 'node:fs';

// The numbered slide links in the editorial guide define both PDF editions.
export function briefSlides(slideFiles) {
  const guide = fs.readFileSync(new URL('../docs/brief.md', import.meta.url), 'utf8');
  const files = [...guide.matchAll(/^\d+\. \[[^\]]+\]\(\.\.\/src\/slides\/ko\/([^/()]+\.html)\)/gm)].map(m => m[1]);
  if (files.length !== 12 || new Set(files).size !== files.length) {
    throw new Error('docs/brief.md: expected 12 distinct slide links');
  }
  if (files[0] !== slideFiles[0] || files.at(-1) !== slideFiles.at(-1)) {
    throw new Error('docs/brief.md: the brief must start with the cover and end with the contact slide');
  }
  for (const file of files) {
    if (!slideFiles.includes(file)) throw new Error(`docs/brief.md: unknown slide "${file}"`);
  }
  return files;
}
