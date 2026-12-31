// craftleaf-studio#22: node --test .github/tests/invoice-rounding.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const context = vm.createContext({});
vm.runInContext(readFileSync(new URL('../../tools/invoice/app.js', import.meta.url), 'utf8'), context);
const S = context.InvoiceStudio;
const plain = (v) => JSON.parse(JSON.stringify(v));

test('JPY lines add up to the subtotal they are printed with', () => {
  const t = S.calculateTotals({ currency: 'JPY', items: [{ qty: 0.5, rate: 101 }, { qty: 0.5, rate: 101 }] });
  assert.deepEqual(plain(t.lineAmounts), [51, 51]);
  assert.equal(t.subtotal, 102);
  assert.equal(S.formatMoney(t.subtotal, 'JPY'), S.formatMoney(51 + 51, 'JPY'));
});

test('exact half-cents of tax always round up', () => {
  const tax = (rate) => S.calculateTotals({ currency: 'USD', items: [{ qty: 1, rate }], taxRate: 10 }).taxAmount;
  assert.deepEqual([1.25, 1.45, 1.05, 1.15].map(tax), [0.13, 0.15, 0.11, 0.12]);
  assert.equal(S.formatMoney(1.005, 'USD'), S.formatMoney(1.01, 'USD'));
  assert.equal(S.toMinorUnits('1.005', 'USD'), 101);
});

test('a credit line mirrors the charge it reverses', () => {
  const t = S.calculateTotals({ currency: 'JPY', items: [{ qty: 0.5, rate: 101 }, { qty: -0.5, rate: 101 }] });
  assert.deepEqual([...t.lineAmounts, t.subtotal], [51, -51, 0]);
});

test('discount, tax and partial payment', () => {
  const jpy = S.calculateTotals({ currency: 'JPY', items: [{ qty: 1.5, rate: 333 }, { qty: 1, rate: 1000 }], discountType: 'percent', discountValue: 2.5, taxRate: 10, amountPaid: 500 });
  assert.deepEqual(plain(jpy), { lineAmounts: [500, 1000], roundingAdjustment: 0, subtotal: 1500, discountAmount: 38, taxableBase: 1462, taxAmount: 146, total: 1608, amountPaid: 500, balanceDue: 1108 });
  const usd = S.calculateTotals({ currency: 'USD', items: [{ qty: 3, rate: 0.35 }], discountType: 'fixed', discountValue: 0.1, taxRate: 10, amountPaid: 0.5 });
  assert.deepEqual(plain(usd), { lineAmounts: [1.05], roundingAdjustment: 0, subtotal: 1.05, discountAmount: 0.1, taxableBase: 0.95, taxAmount: 0.1, total: 1.05, amountPaid: 0.5, balanceDue: 0.55 });
});

test('printed rows reconcile in every currency', () => {
  let seed = 22;
  const rnd = (n) => { seed = (seed * 48271) % 2147483647; return seed % n; };
  for (const currency of Object.keys(S.CURRENCIES)) {
    const minor = (v) => S.toMinorUnits(v, currency);
    for (let n = 0; n < 500; n++) {
      const doc = { currency, items: Array.from({ length: 1 + rnd(5) }, () => ({ qty: rnd(4000) / 100, rate: rnd(500000) / 100 })), discountType: rnd(2) ? 'fixed' : 'percent', discountValue: rnd(3000) / 100, taxRate: rnd(2500) / 100, amountPaid: rnd(90000) / 100 };
      const t = S.calculateTotals(doc);
      assert.equal(t.lineAmounts.reduce((a, v) => a + minor(v), 0), minor(t.subtotal));
      assert.equal(minor(t.subtotal) - minor(t.discountAmount) + minor(t.taxAmount), minor(t.total));
      assert.equal(Math.max(0, minor(t.total) - minor(t.amountPaid)), minor(t.balanceDue));
    }
  }
});

// Written by the revision before the fix (3f9c216).
const OLD_ENTRY = {
  subtotal: 101, discount: 0, tax: 10.1, total: 111.1, amountPaid: 50, balanceDue: 61.1,
  snapshot: { currency: 'JPY', discountType: 'percent', discountValue: 0, taxRate: 10, amountPaid: 50, items: [{ qty: 0.5, rate: 101 }, { qty: 0.5, rate: 101 }] }
};

test('an invoice archived before the fix reopens with the amounts it was issued with', () => {
  const before = JSON.stringify(OLD_ENTRY);
  const doc = S.docFromLedgerEntry(OLD_ENTRY);
  const t = S.calculateTotals(doc);
  assert.deepEqual([t.subtotal, t.taxAmount, t.total, t.balanceDue, t.roundingAdjustment], [101, 10, 111, 61, -1]);
  assert.equal(JSON.stringify(OLD_ENTRY), before);

  assert.equal(S.calculateTotals({ ...doc, amountPaid: 111 }).balanceDue, 0);
  const edited = S.calculateTotals({ ...doc, items: [...doc.items, { qty: 1, rate: 10 }] });
  assert.deepEqual([edited.subtotal, edited.total, edited.roundingAdjustment], [112, 123, 0]);
});

test('a fractional yen deposit keeps the balance due it was issued with', () => {
  const entry = {
    subtotal: 1015, discount: 0, tax: 0, total: 1015, amountPaid: 507.5, balanceDue: 507.5,
    snapshot: { currency: 'JPY', discountType: 'percent', discountValue: 0, taxRate: 0, amountPaid: 507.5, items: [{ qty: 1, rate: 1015 }] }
  };
  const t = S.calculateTotals(S.docFromLedgerEntry(entry));
  assert.deepEqual([t.total, t.amountPaid, t.balanceDue], [1015, 508, 508]);
});

test('changing the discount or tax of an archived invoice uses the new rounding', () => {
  const doc = S.docFromLedgerEntry(OLD_ENTRY);
  assert.equal(S.calculateTotals({ ...doc, discountValue: 50 }).total, 56);
  assert.equal(S.calculateTotals({ ...doc, taxRate: 20 }).total, 122);
});

test('billing the same work under a new invoice number uses the new rounding', () => {
  const doc = S.docFromLedgerEntry({ ...OLD_ENTRY, snapshot: { ...OLD_ENTRY.snapshot, invNumber: 'INV-1' } });
  assert.equal(S.calculateTotals(doc).total, 111);
  const next = S.calculateTotals({ ...doc, invNumber: 'INV-2' });
  assert.deepEqual([next.total, next.roundingAdjustment], [112, 0]);
});

test('an entry the new rounding agrees with reopens unmarked', () => {
  const snapshot = { currency: 'USD', items: [{ qty: 2, rate: 10 }], taxRate: 10, amountPaid: 0 };
  assert.equal(S.docFromLedgerEntry({ subtotal: 20, discount: 0, tax: 2, total: 22, amountPaid: 0, balanceDue: 22, snapshot }).issuedTotals, undefined);
});

test('retainer overage of an exact half-cent rounds up', () => {
  const r = S.computeRetainerFifoRollover([{ month: '2026-12', includedHours: 0, loggedHours: 11 / 60 }], { overageRateUsd: 1.5 });
  assert.equal(r.summary.totalOverageCents, 28);
});
