// craftleaf-studio#33: node --test .github/tests/invoice-dates.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const app = readFileSync(new URL('../../tools/invoice/app.js', import.meta.url), 'utf8');

/** The invoice module as loaded at `now` (ISO with offset) by a user in `tz`. */
function studioAt(tz, now) {
  process.env.TZ = tz;
  const context = vm.createContext({});
  vm.runInContext(`{ const Real = Date; const at = Real.parse('${now}');
    globalThis.Date = class extends Real { constructor(...a) { super(...(a.length ? a : [at])); } static now() { return at; } }; }`, context);
  vm.runInContext(app, context);
  return context.InvoiceStudio;
}

for (const [tz, now, issue, due] of [
  ['America/Los_Angeles', '2026-12-31T17:30:00-08:00', '2026-12-31', '2027-01-14'],
  ['America/New_York', '2026-12-31T20:00:00-05:00', '2026-12-31', '2027-01-14'],
  ['Asia/Shanghai', '2027-01-01T07:30:00+08:00', '2027-01-01', '2027-01-15'],
  // Clocks go back on 2027-11-07: 14 days ahead is still the 14th calendar day.
  ['America/Los_Angeles', '2027-10-31T23:30:00-07:00', '2027-10-31', '2027-11-14'],
]) {
  test(`${tz} ${now}: issue ${issue}, due ${due}`, () => {
    const S = studioAt(tz, now);
    assert.equal(S.localIsoDate(), issue);
    assert.equal(S.localIsoDate(14), due);
  });
}

test('hours marked as invoiced in the evening get the local date', () => {
  const S = studioAt('America/Los_Angeles', '2026-12-31T17:30:00-08:00');
  const res = S.confirmInvoicedEntries(
    [{ entryId: 'E1', clientName: 'Acme', projectName: 'Site', workDate: '2026-12-30', durationMinutes: 60, minutes: 60, hourlyRate: 100, billable: true, description: 'Work' }],
    [], { invoiceNumber: 'INV-1', clientName: 'Acme' });
  assert.equal(res.ok, true, JSON.stringify(res));
  assert.equal(res.updatedRegister[0].confirmedDate, '2026-12-31');
});
