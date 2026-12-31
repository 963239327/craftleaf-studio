// craftleaf-studio#31: node --test .github/tests/invoice-draft.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const app = readFileSync(new URL('../../tools/invoice/app.js', import.meta.url), 'utf8');
const DRAFT = 'craftleaf_invoice_draft_v1';

/** One visit to the invoice page: `disk` is the browser storage that outlives it. */
function visit(disk, search = '', { full = () => false } = {}) {
  const make = () => {
    const on = {};
    const el = { style: { setProperty() {} }, children: [], value: '', addEventListener: (t, f) => (on[t] ??= []).push(f), fire: (t, v) => { if (v !== undefined) el.value = v; on[t].forEach((f) => f({ target: el, currentTarget: el })); }, appendChild: (c) => el.children.push(c), setAttribute() {}, getAttribute: () => '', focus() {}, querySelectorAll: () => [], querySelector: () => null, classList: { add() {}, remove() {}, toggle() {}, contains: () => false } };
    Object.defineProperty(el, 'innerHTML', { get: () => '', set: () => { el.children = []; } });
    return el;
  };
  const els = {};
  const $ = (id) => (els[id] ??= make());
  const context = vm.createContext({
    URLSearchParams, URL, setTimeout, console, location: { search }, addEventListener() {},
    localStorage: { getItem: (k) => disk[k] ?? null, setItem: (k, v) => { if (full(k)) throw new Error('quota'); disk[k] = v; }, removeItem: (k) => { delete disk[k]; } },
    document: { readyState: 'complete', documentElement: make(), body: make(), getElementById: $, createElement: make, querySelectorAll: () => [], querySelector: () => null, addEventListener() {} },
  });
  context.window = context;
  context.CraftLeafSDK = { isUnlocked: () => true };
  vm.runInContext(app, context);
  const find = (el, text) => (el.textContent === text ? el : el.children.map((c) => find(c, text)).find(Boolean));
  const item = () => $('lineItemsList').children[0].children[0];
  return {
    $, type: (id, v) => $(id).fire('input', v), typeItem: (v) => { item().value = v; item().fire('input'); },
    seen: () => [$('senderNameInput').value, $('clientNameInput').value, item().value],
    press: (text) => Object.values(els).map((el) => find(el, text)).find(Boolean).fire('click'),
    offered: () => $('heldDocBar').style.display !== 'none',
  };
}

const MINE = ['Maple Test Studio', 'Test Client LLC', 'My real work item'];
function write(page) {
  page.type('senderNameInput', MINE[0]);
  page.type('clientNameInput', MINE[1]);
  page.typeItem(MINE[2]);
}

test('looking at a guide link leaves the saved invoice alone', () => {
  const disk = {};
  write(visit(disk));
  const link = visit(disk, '?template=design');
  assert.notDeepEqual(link.seen(), MINE);
  assert.ok(link.offered());
  assert.deepEqual(visit(disk).seen(), MINE);
});

test('a template from the menu can be undone, at once or after a reload', () => {
  const disk = {};
  const page = visit(disk);
  write(page);
  page.$('templateSelect').fire('change', 'design');
  assert.notDeepEqual(page.seen(), MINE);
  assert.deepEqual(visit(disk).seen(), MINE);
  page.$('heldDocRestoreBtn').fire('click');
  assert.deepEqual(page.seen(), MINE);
  assert.ok(!page.offered());
});

test('after editing the template both invoices are kept, and they can be swapped', () => {
  const disk = {};
  write(visit(disk));
  visit(disk, '?template=design').type('senderNameInput', 'Second');
  const page = visit(disk);
  assert.equal(page.seen()[0], 'Second');
  page.$('heldDocRestoreBtn').fire('click');
  assert.deepEqual(page.seen(), MINE);
  page.$('heldDocRestoreBtn').fire('click');
  assert.equal(page.seen()[0], 'Second');
  page.$('heldDocRestoreBtn').fire('click');
  assert.deepEqual(visit(disk).seen(), MINE);
});

test('an untouched sample is not saved and not offered back', () => {
  const disk = {};
  const page = visit(disk);
  page.$('templateSelect').fire('change', 'design');
  assert.equal(disk[DRAFT], undefined);
  assert.ok(!page.offered());
});

test('the saved invoice is not overwritten when there is no room to keep a copy', () => {
  const disk = {};
  write(visit(disk));
  visit(disk, '?template=design', { full: (k) => k !== DRAFT }).type('senderNameInput', 'Second');
  assert.deepEqual(visit(disk).seen(), MINE);
});

test('deleting the kept invoice really removes it', () => {
  const disk = {};
  write(visit(disk));
  const link = visit(disk, '?template=design');
  link.$('heldDocDiscardBtn').fire('click');
  assert.ok(!link.offered());
  assert.ok(!JSON.stringify(disk).includes('Maple'));
});

test('opening a ledger invoice keeps the one being written', () => {
  const snapshot = { currency: 'USD', senderName: 'Maple', clientName: 'Ledger Client', invNumber: 'INV-7', items: [{ desc: 'Old work', qty: 1, rate: 10 }] };
  const disk = { craftleaf_invoice_crm_v1: JSON.stringify({ clients: [], catalog: [], ledger: [{ id: 'L1', invNumber: 'INV-7', clientName: 'Ledger Client', currency: 'USD', total: 10, balanceDue: 10, status: 'SENT', issueDate: '2026-12-01', dueDate: '2026-12-15', snapshot }] }) };
  const page = visit(disk);
  write(page);
  page.$('crmTabLedger').fire('click');
  page.press('Load');
  assert.equal(page.seen()[1], 'Ledger Client');
  const later = visit(disk);
  later.$('heldDocRestoreBtn').fire('click');
  assert.deepEqual(later.seen(), MINE);
});

test('copying unbilled hours keeps the invoice being written', () => {
  const disk = {};
  const page = visit(disk);
  write(page);
  page.$('pushUnbilledToInvoiceBtn').fire('click');
  assert.notEqual(page.seen()[2], MINE[2]);
  page.$('heldDocRestoreBtn').fire('click');
  assert.deepEqual(page.seen(), MINE);
});
