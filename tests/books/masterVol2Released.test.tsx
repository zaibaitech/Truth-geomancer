// Volume 2 as the app serves it once released (the real release switch, no mocks of it). Renders the public
// pages as a signed-out visitor receives them and checks what they show and that no paid text appears.
import React, { isValidElement, type ReactNode } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { MASTER_VOL2_RELEASED } from '@/content/books';
import { openDatabase, type Db } from '@/lib/server/db';
import { VOL2_CHAPTERS } from '@/lib/server/content/masterOfGeomancyVol2';

let db: Db;
vi.mock('@/lib/server/db', async (orig) => ({ ...(await orig<typeof import('@/lib/server/db')>()), getDb: () => db }));
vi.mock('@/lib/server/session', () => ({
  getCurrentUserIfPresent: async () => null,
  getCurrentUser: async () => {
    throw new Error('a public page must not mint an identity');
  },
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
async function render(load: () => Promise<{ default: unknown }>, props: unknown = {}) {
  const Page = (await load()).default as (p: unknown) => Promise<ReactNode>;
  return renderToStaticMarkup(<>{await resolveTree(await Page(props))}</>);
}

beforeEach(() => {
  db = openDatabase(':memory:');
});
afterEach(async () => {
  await db.close();
});

describe.skipIf(!MASTER_VOL2_RELEASED)('the public pages once Volume 2 is released', () => {
  it('lists Volume 2 in the library with its cover and a link to its page', async () => {
    const html = await render(() => import('../../app/books/page'));
    expect(html).toContain('/books/master-of-geomancy-vol-2');
    expect(html).toContain('Volume 2');
    expect(html).toContain('/covers/master-of-geomancy-vol-2.jpg'.replace(/\//g, '%2F'));
  });

  it('shows the Volume 2 book page with all 27 chapter titles and no chapter text', async () => {
    const html = await render(() => import('../../app/books/[id]/page'), { params: { id: 'master-of-geomancy-vol-2' } });
    expect(html).toContain('Volume 2');
    expect(html).toContain('Not yet unlocked');
    for (const c of VOL2_CHAPTERS) expect(html).toContain(c.title.replace(/&/g, '&amp;'));
    expect(html).toContain('/preview/master-of-geomancy-vol-2');
    for (const c of VOL2_CHAPTERS) for (const b of c.blocks) for (const raw of b.paras) {
      const p = raw.replace(/\*\*/g, '').replace(/\{\{fig:[a-z-]+\}\}\s*/g, '');
      if (p.length > 60) expect(html.includes(p.slice(0, 60))).toBe(false);
    }
  });

  it('offers Volume 2 on the purchase page at GHS 200', async () => {
    const html = await render(() => import('../../app/purchase/page'));
    expect(html).toContain('The Master of Geomancy, Vol. 2');
    expect(html).toContain('GH₵200');
  });
});
