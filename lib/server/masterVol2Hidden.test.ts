// The Master of Geomancy, Vol. 2 while it is NOT released (MASTER_VOL2_RELEASED = false in content/books.ts).
// Until that one switch is flipped, the book must be invisible and unobtainable everywhere: not in the library,
// search, sitemap or admin lists, no /books/<id> route, not purchasable, not grantable, not readable.
// These tests skip themselves once the book is released; masterVol2Access.test.ts then covers the live state.
import { afterEach, describe, expect, it } from 'vitest';
import { openDatabase, type Db } from './db';
import { getOrCreateUser } from './identity';
import { grantEntitlement } from './entitlements';
import { getBookMetadata, getChapterForUser, listAllBooks } from './contentService';
import { BOOKS, MASTER_VOL2_RELEASED, getBookById } from '@/content/books';
import { COMPLETE_LIBRARY_PRODUCT, MASTER_PRODUCT, MASTER_VOL2_PRODUCT, PRODUCT_CATALOGUE, PURCHASABLE_PRODUCTS } from '@/lib/access/products';
import { getAllChapterRefs, getChapterList } from '@/lib/books/chapters';
import { paystackPriceFor } from './paystackCatalogue';
import sitemap from '@/app/sitemap';

const VOL2 = 'master-of-geomancy-vol-2';
const hidden = describe.skipIf(MASTER_VOL2_RELEASED);

let db: Db;
afterEach(async () => {
  try {
    await db?.close();
  } catch {
    // never opened
  }
});

hidden('Volume 2 is hidden until released', () => {
  it('is not in the book list, lookups or metadata', () => {
    expect(BOOKS.map((b) => b.id)).not.toContain(VOL2);
    expect(getBookById(VOL2)).toBeUndefined();
    expect(getBookMetadata(VOL2)).toBeNull();
    expect(listAllBooks().map((b) => b.id)).not.toContain(VOL2);
  });

  it('has no public chapter list, search entries or sitemap URL', () => {
    expect(getChapterList(VOL2)).toEqual([]);
    expect(getAllChapterRefs().some((c) => c.bookId === VOL2)).toBe(false);
    expect(sitemap().some((e) => e.url.includes(VOL2))).toBe(false);
  });

  it('has an inactive product that cannot be bought or granted', async () => {
    expect(MASTER_VOL2_PRODUCT.active).toBe(false);
    expect(PRODUCT_CATALOGUE.map((p) => p.id)).toContain(VOL2);
    expect(PURCHASABLE_PRODUCTS.map((p) => p.id)).not.toContain(VOL2);
    db = openDatabase(':memory:');
    const user = (await getOrCreateUser(db, null)).user.id;
    await expect(grantEntitlement(db, user, VOL2, 'manual-payment')).rejects.toThrow(/inactive/);
  });

  it('serves no chapter to anyone, including owners of the other books', async () => {
    db = openDatabase(':memory:');
    const user = (await getOrCreateUser(db, null)).user.id;
    await grantEntitlement(db, user, MASTER_PRODUCT.id, 'manual-payment');
    await grantEntitlement(db, user, COMPLETE_LIBRARY_PRODUCT.id, 'manual-payment');
    expect(await getChapterForUser(db, user, VOL2, 'accuracy-of-a-chart')).toEqual({ ok: false, reason: 'unauthorized' });
  });
});

describe('Volume 2 price (set in advance, used only once released)', () => {
  it('is GHS 200 and the library bundle price is unchanged', () => {
    expect(paystackPriceFor(VOL2)).toEqual({ minor: 20000, currency: 'GHS' });
    expect(paystackPriceFor('complete-geomancy-library')).toEqual({ minor: 25000, currency: 'GHS' });
  });
});
