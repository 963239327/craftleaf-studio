// craftleaf-studio#32: node --test .github/tests/cardsheet-png-export.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { crc32 } from 'node:zlib';
import vm from 'node:vm';

const read = (name) => readFileSync(new URL('../../cardsheet/' + name, import.meta.url), 'utf8');

/** CardSheet with a canvas that "encodes" to the texts drawn on it, so each exported page can be read back. */
function cardsheet({ pro = true, canvasFails = false } = {}) {
  const downloads = [], alerts = [];
  const canvas = () => {
    const texts = [];
    const ctx = new Proxy({ measureText: (s) => ({ width: s.length }), fillText: (s) => texts.push(s) }, { get: (o, k) => o[k] ?? (() => {}), set: () => true });
    return { getContext: () => ctx, toBlob: (cb) => cb(canvasFails ? null : new Blob([texts.join('\n')])) };
  };
  const anchor = () => { const a = { click: () => downloads.push({ name: a.download, blob: a.href }) }; return a; };
  const context = vm.createContext({
    console, Blob, URL: { createObjectURL: (b) => b, revokeObjectURL() {} }, setTimeout: () => 0, alert: (m) => alerts.push(m),
    document: { addEventListener() {}, getElementById: () => null, body: { appendChild() {}, removeChild() {} }, createElement: (t) => (t === 'canvas' ? canvas() : anchor()) },
  });
  context.window = context;
  context.__CARDSHEET_OFFLINE_PRO_EDITION__ = pro;
  vm.runInContext(read('cardsheet-core.js'), context);
  vm.runInContext(read('app.js').replace(/\}\)\(\);\s*$/, 'globalThis.app = { state, export300DpiPng };\n})();'), context);
  const cards = (n) => Array.from({ length: n }, (_, index) => ({ index, front: `Q${index + 1}`, back: `A${index + 1}` }));
  return {
    downloads, alerts, state: context.app.state,
    async export(count, includeBacks, extra = {}) {
      const core = context.CardSheetCore;
      const grid = core.computeSheetGrid({ paperId: 'a4', orientation: 'portrait', presetId: 'poker', bleedMm: 0, gapMm: 0, safeMarginMm: 5 });
      Object.assign(context.app.state, { includeBacks, backStyle: 'def', _lastGrid: grid, _lastPages: core.computePaginatedSheets(cards(count), grid, { includeBacks, flipEdge: 'long', pageOrder: 'interleaved' }) }, extra);
      context.app.export300DpiPng();
      await new Promise((r) => setTimeout(r, 50));
      return downloads.at(-1);
    },
  };
}

/** Reads a stored ZIP through its central directory, as an unzip tool does. */
async function unzip(blob) {
  const b = Buffer.from(await blob.arrayBuffer());
  const end = b.length - 22;
  assert.equal(b.readUInt32LE(end), 0x06054b50);
  const files = [];
  for (let p = b.readUInt32LE(end + 16); p < end; ) {
    assert.equal(b.readUInt32LE(p), 0x02014b50);
    const [size, nameLength, at] = [b.readUInt32LE(p + 24), b.readUInt16LE(p + 28), b.readUInt32LE(p + 42)];
    const data = b.subarray(at + 30 + b.readUInt16LE(at + 26), at + 30 + b.readUInt16LE(at + 26) + size);
    assert.equal(crc32(data), b.readUInt32LE(p + 16));
    files.push({ name: b.toString('latin1', p + 46, p + 46 + nameLength), lines: data.toString().split('\n') });
    p += 46 + nameLength;
  }
  assert.equal(files.length, b.readUInt16LE(end + 10));
  return files;
}

test('20 cards with backs export 6 pages, fronts and backs, with every card on its page', async () => {
  const s = cardsheet();
  const file = await s.export(20, true);
  assert.equal(file.name, 'cardsheet-a4-poker-300dpi.zip');
  const pages = await unzip(file.blob);
  assert.deepEqual(pages.map((p) => p.name), ['page-01-front.png', 'page-02-back.png', 'page-03-front.png', 'page-04-back.png', 'page-05-front.png', 'page-06-back.png']);
  assert.ok(pages[0].lines.includes('Q1') && pages[0].lines.includes('Q9') && !pages[0].lines.includes('A1'));
  assert.ok(pages[1].lines.includes('A1') && pages[1].lines.includes('A9'));
  assert.ok(pages[4].lines.includes('Q20') && pages[5].lines.includes('A20'));
  assert.equal(s.downloads.length, 1);
});

test('the crest back style prints the crest, not the answers', async () => {
  const s = cardsheet();
  const [, back] = await unzip((await s.export(3, true, { backStyle: 'crest', crestText: 'MYDECK' })).blob);
  assert.ok(back.lines.includes('MYDECK') && !back.lines.includes('A1'));
});

test('one page stays a plain PNG, also for free users', async () => {
  assert.equal((await cardsheet({ pro: false }).export(9, false)).name, 'cardsheet-a4-poker-300dpi.png');
});

test('free users still get the Pro dialog instead of a multi-page file', async () => {
  assert.equal(await cardsheet({ pro: false }).export(20, true), undefined);
});

test('a failed page downloads nothing and says so', async () => {
  const s = cardsheet({ canvasFails: true });
  assert.equal(await s.export(20, true), undefined);
  assert.equal(s.alerts.length, 1);
});
