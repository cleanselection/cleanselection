// SPDX-FileCopyrightText: 2026 kotoverse
// SPDX-License-Identifier: MIT

import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';
import vm from 'node:vm';

const source = await readFile(new URL('../src/cleanselection.js', import.meta.url), 'utf8');

function loadCore(intl = Intl) {
  const context = { window: {}, document: { createElement: () => ({}) }, Intl: intl };
  vm.runInNewContext(source, context);
  return context.window.CleanSelection.prototype;
}

const core = loadCore();

function detector(fragments, radius = 18, detectTolerance = 3) {
  return Object.assign(Object.create(core), {
    fragments, opts: { radius, detectTolerance }, coveredFragments: new Set(), fragmentScores: new Map()
  });
}

test('bucketed detection exactly matches exhaustive detection across layouts and brush sizes', () => {
  let seed = 71;
  const random = () => ((seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 2 ** 32);
  const fragments = Array.from({ length: 5000 }, (_, index) => ({
    index, x: random() * 1200 - 300, y: random() * 15000 - 1000,
    width: random() * 100 + 1, height: index % 67 === 0 ? 300 : random() * 30 + 1
  }));
  fragments.push({ index: 5000, x: 0, y: -64, width: 20, height: 64 });

  for (const reach of [0, 1, 21, 64, 180, 20000]) {
    const indexed = detector(fragments, reach, 0);
    const exhaustive = detector(fragments, reach, 0);
    indexed._indexFragments();
    // Deliberately bypass the index as an independent exhaustive oracle.
    exhaustive._getDetectionCandidates = () => fragments;
    const points = [[0, 0], [20 + reach, -64], [0, reach], [0, -64 - reach]];
    for (let index = 0; index < 200; index++) points.push([random() * 1600 - 400, random() * 18000 - 2000]);
    for (const [x, y] of points) {
      indexed._detect(x, y);
      exhaustive._detect(x, y);
      assert.deepEqual([...indexed.coveredFragments], [...exhaustive.coveredFragments]);
      assert.deepEqual([...indexed.fragmentScores], [...exhaustive.fragmentScores]);
    }
  }
});

test('long-page detection visits nearby text and rebuilding drops old geometry', () => {
  const fragments = Array.from({ length: 50000 }, (_, index) => ({
    index, x: (index % 100) * 8, y: Math.floor(index / 100) * 24, width: 8, height: 18
  }));
  const indexed = detector(fragments);
  indexed._indexFragments();
  assert.ok(indexed._getDetectionCandidates(6000, 21).length < 1000);
  indexed.fragments = [{ index: 0, x: 0, y: -200, width: 10, height: 20 }];
  indexed._indexFragments();
  assert.equal(indexed._getDetectionCandidates(6000, 21).length, 0);
  indexed._detect(5, -190);
  assert.deepEqual([...indexed.coveredFragments], [0]);
  indexed.fragments = [];
  indexed._indexFragments();
  assert.equal(indexed._getDetectionCandidates(0, 21).length, 0);
});

test('shared segmenter preserves graphemes and the non-Segmenter fallback', () => {
  let constructions = 0;
  const shared = loadCore({ Segmenter: class {
    constructor(...args) { constructions++; this.segmenter = new Intl.Segmenter(...args); }
    segment(text) { return this.segmenter.segment(text); }
  } });
  const text = 'A e\u0301 👩🏽‍💻 🇬🇧 العربية\n中文';
  const expected = [...new Intl.Segmenter(undefined, { granularity: 'grapheme' }).segment(text)]
    .map(part => ({ text: part.segment, startOffset: part.index, endOffset: part.index + part.segment.length }));
  for (let i = 0; i < 10; i++) {
    assert.deepEqual(JSON.parse(JSON.stringify(shared._segmentText(text))), expected);
  }
  assert.equal(constructions, 1);
  const fallback = loadCore({})._segmentText(text);
  assert.deepEqual(Array.from(fallback, part => part.text), Array.from(text));
  assert.equal(fallback[fallback.length - 1].endOffset, text.length);
});
