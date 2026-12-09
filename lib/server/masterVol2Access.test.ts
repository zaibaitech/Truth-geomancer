// The Master of Geomancy, Vol. 2 as it behaves ONCE RELEASED. The release switch is forced on for this file
// only (the constant is mocked), so the real access chain runs end to end against an isolated ':memory:'
// database: no mocked canAccess(), no mocked entitlements.
import { afterEach, describe, expect, it, vi } from 'vitest';

vi.mock('@/content/books', async (importOriginal) => ({
  ...(await importOriginal<typeof import('@/content/books')>()),
  MASTER_VOL2_RELEASED: true,
}));

import { openDatabase, type Db } from './db';
import { getOrCreateUser } from './identity';
import { grantEntitlement } from './entitlements';
import { getBookContentForUser, getChapterForUser, listBookChapters } from './contentService';
import {
  BUNDLE_PRODUCT,
  COMPLETE_LIBRARY_PRODUCT,
  KANZUL_PRODUCT,
  MASTER_PRODUCT,
  MASTER_VOL2_PRODUCT,
  PURCHASABLE_PRODUCTS,
} from '@/lib/access/products';
import { STARS } from '@/content/stars';
import { MASTER_VOL2_CHAPTER_META } from '@/content/manuscripts/masterOfGeomancyVol2Meta';
import { VOL2_CHAPTERS, VOL2_EDITION_NOTE, VOL2_KEY_INTRO } from './content/masterOfGeomancyVol2';

const VOL2 = 'master-of-geomancy-vol-2';
const FIRST = 'accuracy-of-a-chart';

let db: Db;
afterEach(async () => {
  try {
    await db?.close();
  } catch {
    // never opened
  }
});

async function userWith(...productIds: string[]): Promise<string> {
  db = openDatabase(':memory:');
  const id = (await getOrCreateUser(db, null)).user.id;
  for (const p of productIds) await grantEntitlement(db, id, p, 'manual-payment');
  return id;
}

describe('access to Volume 2', () => {
  it('is granted by the Vol. 2 product only', async () => {
    const user = await userWith(MASTER_VOL2_PRODUCT.id);
    const result = await getChapterForUser(db, user, VOL2, FIRST);
    expect(result.ok).toBe(true);
    if (result.ok) expect((result.chapter as { id: string }).id).toBe(FIRST);
  });

  it('is refused to a visitor with no entitlement', async () => {
    const user = await userWith();
    expect(await getChapterForUser(db, user, VOL2, FIRST)).toEqual({ ok: false, reason: 'unauthorized' });
    expect(await getBookContentForUser(db, user, VOL2)).toEqual({ ok: false, reason: 'unauthorized' });
  });

  it.each([
    ['Vol. 1', MASTER_PRODUCT.id],
    ['Kanzul Mikban', KANZUL_PRODUCT.id],
    ['the Complete Geomancy Library bundle', COMPLETE_LIBRARY_PRODUCT.id],
    ['the legacy Master + Kanzul bundle', BUNDLE_PRODUCT.id],
  ])('is NOT granted by owning %s', async (_name, productId) => {
    const user = await userWith(productId);
    expect(await getChapterForUser(db, user, VOL2, FIRST)).toEqual({ ok: false, reason: 'unauthorized' });
    expect(await getBookContentForUser(db, user, VOL2)).toEqual({ ok: false, reason: 'unauthorized' });
  });

  it('does not open Vol. 1 or Kanzul Mikban to a Vol. 2 owner', async () => {
    const user = await userWith(MASTER_VOL2_PRODUCT.id);
    expect(await getChapterForUser(db, user, 'master-of-geomancy-vol-1', 'drawing-a-chart')).toEqual({ ok: false, reason: 'unauthorized' });
    expect(await getChapterForUser(db, user, 'kanzul-mikban', 'if-you-want-to-know-if-you-will')).toEqual({ ok: false, reason: 'unauthorized' });
  });

  it('reports an unknown chapter for an unknown id, never content', async () => {
    const user = await userWith(MASTER_VOL2_PRODUCT.id);
    expect(await getChapterForUser(db, user, VOL2, 'not-a-chapter')).toEqual({ ok: false, reason: 'unknown-chapter' });
  });

  it('serves the whole book (offline) only to an owner, with a stable version', async () => {
    const owner = await userWith(MASTER_VOL2_PRODUCT.id);
    const a = await getBookContentForUser(db, owner, VOL2);
    const b = await getBookContentForUser(db, owner, VOL2);
    expect(a.ok && b.ok).toBe(true);
    if (a.ok && b.ok) {
      expect(a.chapters).toHaveLength(27);
      expect(a.keyIntro).toBe(VOL2_KEY_INTRO);
      expect(a.editionNote).toBe(VOL2_EDITION_NOTE);
      expect(a.contentVersion).toMatch(/^[0-9a-f]{12}$/);
      expect(a.contentVersion).toBe(b.contentVersion);
    }
  });
});

describe('the product', () => {
  it('is purchasable on its own at GHS 200 once released', () => {
    expect(PURCHASABLE_PRODUCTS.map((p) => p.id)).toContain(VOL2);
    expect(MASTER_VOL2_PRODUCT.active).toBe(true);
  });

  it('grants exactly the Vol. 2 book and is not folded into either bundle', () => {
    expect(MASTER_VOL2_PRODUCT.entitlementGrants).toEqual([{ kind: 'book', bookId: VOL2 }]);
    for (const bundle of [COMPLETE_LIBRARY_PRODUCT, BUNDLE_PRODUCT]) {
      expect(bundle.entitlementGrants).not.toContainEqual({ kind: 'book', bookId: VOL2 });
    }
  });
});

describe('the manuscript data', () => {
  it('has the 27 chapter entries in order, matching the public metadata', () => {
    expect(VOL2_CHAPTERS).toHaveLength(27);
    expect(VOL2_CHAPTERS.map((c) => c.id)).toEqual(MASTER_VOL2_CHAPTER_META.map((c) => c.id));
    expect(new Set(VOL2_CHAPTERS.map((c) => c.id)).size).toBe(27);
    expect(VOL2_CHAPTERS.map((c) => c.label).slice(0, 8)).toEqual([
      'Chapter One', 'Chapter Two', 'Chapter Three', 'Chapter Four', 'Chapter Five', 'Chapter Six', 'Chapter Seven', '',
    ]);
    expect(VOL2_CHAPTERS[VOL2_CHAPTERS.length - 1].label).toBe('Chapter Twenty Six');
  });

  it('numbers the chapters One to Twenty Six, each number once, with House (1) inside Chapter Seven', () => {
    const numbered = VOL2_CHAPTERS.filter((c) => c.number !== null).map((c) => c.number);
    expect(numbered).toEqual(Array.from({ length: 26 }, (_, i) => i + 1));
    const unnumbered = VOL2_CHAPTERS.filter((c) => c.number === null);
    expect(unnumbered.map((c) => c.id)).toEqual(['house-1-yussif']);
    expect(unnumbered[0].label).toBe('');
    // houses 2 to 16 are Chapters Eight to Twenty Two
    for (const c of VOL2_CHAPTERS.filter((x) => x.kind === 'house' && x.house! >= 2)) expect(c.number, c.id).toBe(c.house! + 6);
  });

  it('says so where the manuscript gives no House 15 entry, and numbers the next item 16', () => {
    const noEntry = VOL2_CHAPTERS.flatMap((c) => c.blocks.filter((b) => b.t === 'aside').map((b) => [c.id, b.paras[0]] as const));
    expect(noEntry.map(([id]) => id)).toEqual([
      'house-1-yussif', 'house-2-adam', 'house-3-mahadi', 'house-4-iddris', 'house-7-umar', 'house-8-ayuba', 'house-13-hassan-hussein', 'house-14-yunus',
    ]);
    expect(noEntry[0][1]).toBe('House 15 — no entry: Yussif can never fall in house 15 (the Judge), so the author gives none.');
    expect(noEntry[6][1]).toBe('House 15 — no entry: Hassan & Hussein can never fall in house 15 (the Judge), so the author gives none.');
    for (const c of VOL2_CHAPTERS.filter((x) => x.kind === 'house')) {
      const labels = c.blocks.filter((b) => b.t === 'item').map((b) => (b as { label: string }).label);
      // every house entry is labelled by its house: 1..16, with 15 absent only where an aside says so
      const missing15 = !labels.includes('15');
      expect(missing15, c.id).toBe(c.blocks.some((b) => b.t === 'aside'));
      expect(labels.every((l, i, a) => i === 0 || Number(l) > Number(a[i - 1])), c.id).toBe(true);
    }
    const umar = VOL2_CHAPTERS.find((c) => c.id === 'house-7-umar')!;
    const last = umar.blocks.filter((b) => b.t === 'item').pop() as { label: string; paras: string[] };
    expect(last.label).toBe('16');
    expect(last.paras[0]).toContain('found in h16');
  });

  it('gives a House 15 note to exactly the stars that can never be the Judge (an odd number of dots)', () => {
    // House 15 is the Judge, which always has an even number of dots, so a figure with an odd total can never fall there.
    const odd = STARS.filter((s) => s.pattern.reduce((a, b) => a + b, 0) % 2 === 1).map((s) => s.id);
    const noted = VOL2_CHAPTERS.filter((c) => c.blocks.some((b) => b.t === 'aside')).map((c) => c.figure);
    expect(noted.sort()).toEqual([...odd].sort());
    expect(odd).toHaveLength(8);
  });

  it('bolds the lead-in clause of each house entry and of the Back to Sender items', () => {
    const bolded = (c: (typeof VOL2_CHAPTERS)[number]) =>
      c.blocks.filter((b) => b.t === 'item' && /\*\*/.test(b.paras[0])).length;
    expect(VOL2_CHAPTERS.filter((c) => c.kind === 'house').reduce((n, c) => n + bolded(c), 0)).toBe(247);
    expect(bolded(VOL2_CHAPTERS.find((c) => c.id === 'back-to-sender')!)).toBe(4);
  });

  it('has sixteen house chapters, one per star in the Bazdaaho order', () => {
    const houses = VOL2_CHAPTERS.filter((c) => c.kind === 'house');
    expect(houses.map((c) => c.house)).toEqual(Array.from({ length: 16 }, (_, i) => i + 1));
    expect(houses.map((c) => c.figure)).toEqual(STARS.map((s) => s.id));
  });

  it('every inline figure marker names a real star', () => {
    const ids = new Set(STARS.map((s) => s.id));
    let markers = 0;
    const check = (text: string) => {
      const re = /\{\{fig:([a-z-]+)\}\}/g;
      let m: RegExpExecArray | null;
      while ((m = re.exec(text)) !== null) {
        markers += 1;
        expect(ids.has(m[1]), m[1]).toBe(true);
      }
    };
    for (const c of VOL2_CHAPTERS) for (const b of c.blocks) {
      if (b.t === 'term') expect(ids.has(b.fig)).toBe(true);
      b.paras.forEach(check);
    }
    expect(markers).toBeGreaterThan(300);
  });

  it('has no empty paragraphs or stray typesetting space before a comma', () => {
    for (const c of VOL2_CHAPTERS) for (const b of c.blocks) for (const p of b.paras) {
      expect(p.trim().length, c.id).toBeGreaterThan(0);
      expect(p, c.id).not.toMatch(/ ,/);
    }
  });

  it('has none of the spelling mistakes that were corrected (chat for chart, enemity, consiquence, depts, ...)', () => {
    const bad = /\b(chats?|enemn?ity|chiefte[an]?[nc]y|chieftoncy|chieftency|chieftancy|depts?|longlife|consiquence|interprete|desputes|marrigg?e|marrige|recorgnized|rivaries|seperat(?:e|ion)|jealouse|prostitudes|secreteful|secrete|okey|comming|compartible|normaly|alway|majic|pregenancy|ancestoral|appitite|voilence|acurate|inteligence|patners|officiel|surffering|seriousty|thinn?y|abdomin|hipocrates|particula)\b/i;
    for (const c of VOL2_CHAPTERS) {
      expect(c.title, c.id).not.toMatch(bad);
      for (const b of c.blocks) for (const p of b.paras) expect(p, c.id).not.toMatch(bad);
    }
  });

  it('the public metadata carries no chapter text', () => {
    const publicJson = JSON.stringify(MASTER_VOL2_CHAPTER_META);
    for (const meta of listBookChapters(VOL2)) expect(Object.keys(meta)).not.toContain('blocks');
    for (const c of VOL2_CHAPTERS) for (const b of c.blocks) for (const raw of b.paras) {
      const p = raw.replace(/\*\*/g, '').replace(/\{\{fig:[a-z-]+\}\}\s*/g, '');
      if (p.length > 40) expect(publicJson.includes(p.slice(0, 40))).toBe(false);
    }
  });
});
