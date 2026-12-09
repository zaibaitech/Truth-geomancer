// Renders the real Volume 2 reader page and sample page to HTML, as the server would, with the release switch
// forced on for this file. Checks the three states a visitor can be in, and what the page contains.
import React, { isValidElement, type ReactNode } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const { VOL2_BOOK } = vi.hoisted(() => ({
  VOL2_BOOK: {
    id: 'master-of-geomancy-vol-2',
    title: 'The Master of Geomancy',
    subtitle: 'Volume 2',
    author: 'Sheikh Abdul Basit Bayan',
    description: 'test',
    priceDisplay: 'In your library',
    status: 'readable' as const,
    coverFrom: '#000',
    coverTo: '#000',
    chapterCount: 27,
  },
}));

vi.mock('@/content/books', async (orig) => {
  const m = await orig<typeof import('@/content/books')>();
  return {
    ...m,
    MASTER_VOL2_RELEASED: true,
    BOOKS: [...m.BOOKS, VOL2_BOOK],
    getBookById: (id: string) => (id === VOL2_BOOK.id ? VOL2_BOOK : m.getBookById(id)),
  };
});

let db: import('@/lib/server/db').Db;
let currentUserId: string | null = null;
vi.mock('@/lib/server/db', async (orig) => ({ ...(await orig<typeof import('@/lib/server/db')>()), getDb: () => db }));
vi.mock('@/lib/server/session', () => ({
  getCurrentUserIfPresent: async () => (currentUserId ? { id: currentUserId } : null),
  getCurrentUser: async () => ({ id: currentUserId }),
}));
vi.mock('next/navigation', () => ({
  usePathname: () => '/',
  useRouter: () => ({ refresh() {}, push() {}, replace() {}, back() {}, prefetch() {} }),
  useSearchParams: () => new URLSearchParams(),
  redirect: (to: string) => {
    throw new Error(`redirect(${to})`);
  },
  notFound: () => {
    throw new Error('notFound()');
  },
}));

import { openDatabase } from '@/lib/server/db';
import { getOrCreateUser } from '@/lib/server/identity';
import { grantEntitlement } from '@/lib/server/entitlements';
import { VOL2_CHAPTERS } from '@/lib/server/content/masterOfGeomancyVol2';

async function resolveTree(node: ReactNode): Promise<ReactNode> {
  if (Array.isArray(node)) return Promise.all(node.map(resolveTree));
  if (!isValidElement(node)) return node;
  const { type, props } = node as React.ReactElement<Record<string, unknown>>;
  if (typeof type === 'function' && type.constructor.name === 'AsyncFunction') {
    return resolveTree(await (type as (p: unknown) => Promise<ReactNode>)(props));
  }
  if (props && 'children' in props) {
    return React.cloneElement(node as React.ReactElement, undefined, ...([] as ReactNode[]).concat(await resolveTree(props.children as ReactNode)));
  }
  return node;
}

async function render(load: () => Promise<{ default: unknown }>, props: unknown) {
  const Page = (await load()).default as (p: unknown) => Promise<ReactNode>;
  return renderToStaticMarkup(<>{await resolveTree(await Page(props))}</>);
}

const readerProps = { params: { id: 'master-of-geomancy-vol-2' } };
const loadReader = () => import('../../app/books/[id]/read/page');
const loadSample = () => import('../../app/preview/master-of-geomancy-vol-2/page');

beforeEach(() => {
  db = openDatabase(':memory:');
  currentUserId = null;
});
afterEach(async () => {
  await db.close();
});

describe('the Volume 2 reader page', () => {
  it('shows a signed-out visitor the lock screen and none of the text', async () => {
    const html = await render(loadReader, readerProps);
    expect(html).toContain('isn’t in your library yet');
    for (const c of VOL2_CHAPTERS) {
      expect(html).not.toContain(c.title);
      for (const b of c.blocks) for (const raw of b.paras) {
        const p = raw.replace(/\*\*/g, '').replace(/\{\{fig:[a-z-]+\}\}\s*/g, '');
        if (p.length > 40) expect(html.includes(p.slice(0, 40))).toBe(false);
      }
    }
  });

  it('shows an owner of another book the lock screen too', async () => {
    currentUserId = (await getOrCreateUser(db, null)).user.id;
    await grantEntitlement(db, currentUserId, 'complete-geomancy-library', 'manual-payment');
    const html = await render(loadReader, readerProps);
    expect(html).toContain('isn’t in your library yet');
    expect(html).not.toContain('Back to Sender in Geomancy');
  });

  it('shows an owner the whole book, with figures, numbered items, notes and manuscript pages', async () => {
    currentUserId = (await getOrCreateUser(db, null)).user.id;
    await grantEntitlement(db, currentUserId, 'master-of-geomancy-vol-2', 'manual-payment');
    const html = await render(loadReader, readerProps);

    expect(html).toContain('Key to the Sixteen Figures');
    for (const c of VOL2_CHAPTERS) {
      expect(html, c.id).toContain(`id="${c.id}"`);
      expect(html).toContain(c.title.replace(/&/g, '&amp;'));
    }
    expect(html).toContain('Chapter Twenty Six');
    // House (1) sits inside Chapter Seven: no second "Chapter Eight" and no raw bold markers
    expect((html.match(/Chapter Eight(?!een)/g) ?? []).length).toBe(1);
    expect(html).not.toContain('**');
    expect(html).toContain('House 15 — no entry: Yussif can never fall in house 15 (the Judge), so the author gives none.');
    expect(html).toContain('<strong');
    expect(html).toContain('Manuscript page 136');
    expect(html).toContain('Back to Sender in Geomancy');
    expect(html).toContain('If Adam is found in h1');
    // no raw figure markers ever reach the page
    expect(html).not.toContain('{{fig:');
    // inline figures are drawn as labelled images, and the Chapter Three note is boxed
    expect((html.match(/role="img"/g) ?? []).length).toBeGreaterThan(300);
    expect(html).toContain('Ayatul-Kursiyu 9x');
    expect(html).toContain('>Note<');
  });
});

describe('the Volume 2 free sample page', () => {
  it('is open to a signed-out visitor, shows Chapter One only, and links to purchase', async () => {
    const html = await render(loadSample, {});
    expect(html).toContain('The Accuracy or Network of a Chart in Geomancy');
    expect(html).toContain('check house 1');
    expect(html).toContain('/purchase/master-of-geomancy-vol-2');
    expect(html).not.toContain('Process and Skills Involved');
    expect(html).not.toContain('Back to Sender');
    expect(html).not.toContain('If Adam is found');
  });

  it('points an owner to the full book instead', async () => {
    currentUserId = (await getOrCreateUser(db, null)).user.id;
    await grantEntitlement(db, currentUserId, 'master-of-geomancy-vol-2', 'manual-payment');
    const html = await render(loadSample, {});
    expect(html).toContain('/books/master-of-geomancy-vol-2/read');
    expect(html).not.toContain('/purchase/master-of-geomancy-vol-2');
  });
});
