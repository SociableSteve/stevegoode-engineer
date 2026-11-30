import process from 'node:process';
import { readFileSync } from 'node:fs';
import { URL, pathToFileURL } from 'node:url';

export function previewUrl(output, prNumber) {
  if (!/^\d+$/.test(prNumber)) throw new Error('Invalid pull request number.');
  const lines = output.split(/\r?\n/);
  const responses = [];
  // Wrangler can print progress lines before its pretty-printed JSON object.
  for (let start = 0; start < lines.length; start++) {
    if (!lines[start].trimStart().startsWith('{')) continue;
    for (let end = start; end < lines.length; end++) {
      if (!lines[end].trimEnd().endsWith('}')) continue;
      let parsed;
      try {
        parsed = JSON.parse(lines.slice(start, end + 1).join('\n'));
      } catch {
        continue;
      }
      if (parsed?.preview && Array.isArray(parsed.preview.urls))
        responses.push(parsed);
      start = end;
      break;
    }
  }
  if (responses.length !== 1)
    throw new Error('Expected exactly one Wrangler Preview JSON result.');
  const urls = responses[0].preview.urls.filter((value) => {
    if (typeof value !== 'string') return false;
    try {
      const url = new URL(value);
      return (
        url.protocol === 'https:' &&
        !url.username &&
        !url.password &&
        !url.port &&
        !url.search &&
        !url.hash &&
        url.pathname === '/' &&
        url.hostname ===
          `pr-${prNumber}-stevegoode-engineer.steve-goode.workers.dev`
      );
    } catch {
      return false;
    }
  });
  if (urls.length !== 1)
    throw new Error(
      'No unique active workers.dev URL for this PR. Verify production preview_urls is enabled.',
    );
  return urls[0];
}

if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(process.argv[1]).href
) {
  process.stdout.write(
    previewUrl(readFileSync(0, 'utf8'), process.argv[2] ?? ''),
  );
}
