import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Header } from '@/components/layout/Header';
import { Card } from '@/components/ui/Card';
import { Vol2ChapterBody } from '@/components/books/MasterVol2Body';
import { getBookById } from '@/content/books';
import { VOL2_SAMPLE_CHAPTER } from '@/content/public/masterVol2Sample';
import { getCurrentUserIfPresent } from '@/lib/server/session';
import { getDb } from '@/lib/server/db';
import { canAccessForUser } from '@/lib/server/accessService';

const BOOK_ID = 'master-of-geomancy-vol-2';

// The free sample of The Master of Geomancy, Vol. 2: one short chapter, open to everyone and repeatable
// (unlike the one-use previews of the other books, which run a method once). The text is the public module
// content/public/masterVol2Sample.ts, not the paid server content. Until Volume 2 is released the whole
// route is a 404, exactly like every other /books/<id> route for an unreleased book.
export default async function MasterVol2SamplePage() {
  const book = getBookById(BOOK_ID);
  if (!book) notFound();

  const user = await getCurrentUserIfPresent();
  const entitled = user !== null && (await canAccessForUser(getDb(), user.id, { kind: 'book', bookId: BOOK_ID }));
  const chapter = VOL2_SAMPLE_CHAPTER;

  return (
    <div>
      <Header title="Free sample" subtitle={`${book.title}, ${book.subtitle}`} />
      <div className="space-y-4 px-4 py-4">
        <div>
          <p className="type-label uppercase tracking-widest text-sand/65">{chapter.label}</p>
          <h2 className="font-logo text-xl leading-snug text-sand-light">{chapter.title}</h2>
          <p className="mt-1 type-meta italic text-sand/65">Manuscript page {chapter.manuscriptPage}</p>
        </div>
        <Vol2ChapterBody blocks={chapter.blocks} />
        <Card className="text-center">
          <p className="type-body font-semibold text-sand-light">This is one chapter of the book</p>
          <p className="mt-1.5 type-body text-sand/70">
            Volume 2 teaches how to read a chart: the nature of each of the sixteen stars and the meaning of every star in every house.
          </p>
          <Link
            href={entitled ? `/books/${BOOK_ID}/read` : `/purchase/${BOOK_ID}`}
            className="mt-4 inline-block min-h-[44px] rounded-xl bg-clay px-4 py-2.5 type-body font-semibold text-ink"
          >
            {entitled ? 'Read the full book' : 'Get the full book'}
          </Link>
        </Card>
      </div>
    </div>
  );
}
