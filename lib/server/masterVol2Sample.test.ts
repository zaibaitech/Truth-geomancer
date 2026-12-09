// The free sample of Volume 2 is a COPY of Chapter One in a public module. This test keeps the copy identical
// to the paid server content, so editing one without the other fails.
import { describe, expect, it } from 'vitest';
import { VOL2_SAMPLE_CHAPTER } from '@/content/public/masterVol2Sample';
import { VOL2_CHAPTERS } from './content/masterOfGeomancyVol2';

describe('Volume 2 free sample chapter', () => {
  it('is exactly Chapter One of the paid content', () => {
    const paid = VOL2_CHAPTERS.find((c) => c.id === VOL2_SAMPLE_CHAPTER.id);
    expect(paid).toBeDefined();
    expect(VOL2_SAMPLE_CHAPTER).toEqual({
      id: paid!.id,
      number: paid!.number,
      label: paid!.label,
      title: paid!.title,
      manuscriptPage: paid!.manuscriptPage,
      blocks: paid!.blocks,
    });
  });

  it('is only Chapter One: no other chapter text is in the public module', () => {
    const others = VOL2_CHAPTERS.filter((c) => c.id !== VOL2_SAMPLE_CHAPTER.id);
    const publicJson = JSON.stringify(VOL2_SAMPLE_CHAPTER);
    for (const c of others) for (const b of c.blocks) for (const p of b.paras) {
      if (p.length > 60) expect(publicJson.includes(p)).toBe(false);
    }
  });
});
