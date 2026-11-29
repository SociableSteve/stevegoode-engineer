import assert from 'node:assert/strict';
import { test } from 'node:test';
import { getSite } from '../src/site.ts';

test('AI and engineering sites have independent identities and canonical origins', () => {
  assert.equal(getSite('ai').url, 'https://stevegoode.ai');
  assert.equal(getSite('engineer').url, 'https://stevegoode.engineer');
  assert.equal(getSite('ai').domain, 'ai');
  assert.equal(getSite('engineer').domain, 'engineer');
});

test('unknown domains fail closed', () => {
  assert.throws(() => getSite('unknown'), /Unknown website domain/);
});
