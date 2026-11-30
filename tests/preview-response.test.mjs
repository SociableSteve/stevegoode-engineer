import assert from 'node:assert/strict';
import { test } from 'node:test';
import { previewUrl } from '../scripts/preview-response.mjs';

const url = 'https://pr-9-stevegoode-engineer.steve-goode.workers.dev';
const response = { preview: { urls: [url] }, deployment: { id: 'example' } };

test('extracts a preview from pure or mixed Wrangler JSON output', () => {
  assert.equal(previewUrl(JSON.stringify(response), '9'), url);
  assert.equal(
    previewUrl(
      `Uploading assets...\n${JSON.stringify(response, null, 2)}\nDone`,
      '9',
    ),
    url,
  );
});

test('rejects missing routes, wrong PR URLs and malformed results', () => {
  assert.throws(
    () => previewUrl(JSON.stringify({ preview: { urls: [] } }), '9'),
    /No unique active/,
  );
  assert.throws(
    () => previewUrl(JSON.stringify(response), '8'),
    /No unique active/,
  );
  assert.throws(() => previewUrl('unstructured output', '9'), /exactly one/);
  assert.throws(
    () =>
      previewUrl(
        JSON.stringify({
          preview: {
            urls: ['https://pr-9-stevegoode-engineer.attacker.example'],
          },
        }),
        '9',
      ),
    /No unique active/,
  );
});

test('rejects a different Workers account', () => {
  assert.throws(
    () =>
      previewUrl(
        JSON.stringify({
          preview: {
            urls: [
              'https://pr-9-stevegoode-engineer.other-account.workers.dev',
            ],
          },
        }),
        '9',
      ),
    /No unique active/,
  );
});
