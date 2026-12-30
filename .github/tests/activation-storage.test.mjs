// craftleaf-studio#23: node --test .github/tests/activation-storage.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const read = (path) => readFileSync(new URL(`../../assets/${path}`, import.meta.url), 'utf8');
const KEY = 'TEST0000-TEST0000-TEST0000-TEST0000';
const SAVED = 'craftleaf_gumroad_key_v3_invoicePro';

function makeStorage(quota = Infinity) {
  const map = new Map();
  return {
    map,
    quota,
    getItem: (k) => (map.has(k) ? map.get(k) : null),
    removeItem: (k) => void map.delete(k),
    setItem(k, v) {
      const used = [...map].reduce((n, [key, val]) => n + (key === k ? 0 : key.length + val.length), 0);
      if (used + k.length + v.length > this.quota) throw new Error('QuotaExceededError');
      map.set(k, v);
    },
  };
}

// storage null = the browser throws on reading window.localStorage / sessionStorage.
function load(storage, { genuine = true, search = '' } = {}) {
  const box = {
    storage,
    calls: 0,
    location: { search, pathname: '/tools/invoice/', hash: '' },
    URLSearchParams,
    fetch: async () => {
      box.calls++;
      return { ok: genuine, status: genuine ? 200 : 404, json: async () => ({ success: genuine, purchase: {} }) };
    },
  };
  for (const name of ['localStorage', 'sessionStorage']) {
    Object.defineProperty(box, name, {
      get() {
        if (!box.storage) throw new Error('SecurityError');
        return box.storage;
      },
    });
  }
  vm.createContext(box);
  vm.runInContext(read('monetization-config.js'), box);
  vm.runInContext(read('monetization-sdk.js'), box);
  return box;
}

test('normal storage: a genuine key is saved and says so', async () => {
  const box = load(makeStorage());
  const res = await box.CraftLeafSDK.verifyLicense('invoicePro', KEY);
  assert.deepEqual([res.valid, res.persisted], [true, true]);
  assert.equal(JSON.parse(box.storage.map.get(SAVED)).licenseKey, KEY);
  assert.equal(box.CraftLeafSDK.hasUnsavedLicense(), false);
});

test('blocked storage: the SDK loads, unlocks for this visit and reports the key as unsaved', async () => {
  const box = load(null, { search: '?utm_source=x' });
  const sdk = box.CraftLeafSDK;
  assert.equal(sdk.canSaveLicense(), false);
  assert.equal(sdk.isUnlocked('invoicePro'), false);
  const res = await sdk.verifyLicense('invoicePro', KEY);
  assert.deepEqual([res.valid, res.persisted, sdk.isUnlocked('invoicePro'), sdk.hasUnsavedLicense()], [true, false, true, true]);
});

test('blocked storage never unlocks a key Gumroad refuses', async () => {
  const box = load(null, { genuine: false });
  const res = await box.CraftLeafSDK.verifyLicense('invoicePro', KEY);
  assert.equal(res.valid, false);
  assert.equal(box.CraftLeafSDK.isUnlocked('invoicePro'), false);
  assert.equal(box.CraftLeafSDK.hasUnsavedLicense(), false);
});

test('full storage counts as unable to save, and leaves no probe behind', async () => {
  const box = load(makeStorage(200));
  assert.equal(box.CraftLeafSDK.canSaveLicense(), false);
  box.storage.quota = 20;
  const res = await box.CraftLeafSDK.verifyLicense('invoicePro', KEY);
  assert.deepEqual([res.valid, res.persisted], [true, false]);
  assert.equal(box.storage.map.size, 0);
});

test('the key of this visit is saved on retry once storage is allowed', async () => {
  const box = load(null);
  await box.CraftLeafSDK.verifyLicense('invoicePro', KEY);
  assert.equal(box.CraftLeafSDK.retrySaveLicenses(), false);
  box.storage = makeStorage();
  assert.equal(box.CraftLeafSDK.retrySaveLicenses(), true);
  assert.equal(JSON.parse(box.storage.map.get(SAVED)).licenseKey, KEY);
  assert.equal(box.CraftLeafSDK.hasUnsavedLicense(), false);
  assert.equal(box.calls, 1);
});

test('a saved key unlocks again on the next visit, and a revoked one is removed', async () => {
  const storage = makeStorage();
  await load(storage).CraftLeafSDK.verifyLicense('invoicePro', KEY);

  const next = load(storage);
  await next.CraftLeafSDK.reverifyStoredLicenses();
  assert.equal(next.CraftLeafSDK.isUnlocked('invoicePro'), true);

  const revoked = load(storage, { genuine: false });
  await revoked.CraftLeafSDK.reverifyStoredLicenses();
  assert.equal(revoked.CraftLeafSDK.isUnlocked('invoicePro'), false);
  assert.equal(storage.map.has(SAVED), false);
});

// craftleaf-studio#25
test('every product sold with a key unlocks again after a reload', async () => {
  const { products } = load(makeStorage()).CRAFTLEAF_MONETIZATION;
  const slots = Object.keys(products).filter((slot) => products[slot].gumroadPermalink);
  assert.ok(slots.includes('techInterviewPrep') && slots.includes('allAccessPass'));
  for (const slot of slots) {
    const storage = makeStorage();
    assert.equal((await load(storage).CraftLeafSDK.verifyLicense(slot, KEY)).valid, true, slot);
    const next = load(storage).CraftLeafSDK;
    await next.reverifyStoredLicenses();
    assert.equal(next.isUnlocked(slot), true, slot);
  }
});
