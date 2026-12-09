import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Header } from '@/components/layout/Header';
import { Badge } from '@/components/ui/Badge';
import { BookCover } from '@/components/books/BookCover';
import { ChapterList } from '@/components/books/ChapterList';
import { OfflineDownloadControl } from '@/components/books/OfflineDownloadControl';
import { WhatsAppButton } from '@/components/whatsapp/WhatsAppButton';
import { getBookById } from '@/content/books';
import { getChapterList } from '@/lib/books/chapters';
import { getCurrentUserIfPresent } from '@/lib/server/session';
import { getDb } from '@/lib/server/db';
import { canAccessForUser } from '@/lib/server/accessService';
import { buildBookContactMessage } from '@/lib/whatsapp';
import { TrackBookPageView } from '@/components/analytics/TrackEvent';
import { JsonLd } from '@/components/seo/JsonLd';
import { bookJsonLd, bookPageTitle, publicPageMetadata, snippet } from '@/lib/seo';

export function generateMetadata({ params }: { params: { id: string } }): Metadata {
  const book = getBookById(params.id);
  if (!book) return {};
  const title = bookPageTitle(book);
  const base = publicPageMetadata({
    title,
    description: snippet(`${title} by ${book.author}. ${book.description}`),
    path: `/books/${book.id}`,
    ...(book.coverImage
      ? { image: { url: book.coverImage, width: 640, height: 922, alt: `${book.title} cover` }, twitterCard: 'summary' as const }
      : {}),
  });
  return { ...base, openGraph: { ...base.openGraph, type: 'book', authors: [book.author] } };
}

// Prompt 30: this page is no longer statically generated — whether the
// offline-download control renders at all now depends on the requester's
// own entitlement (Phase 20: "only show when active entitlement = true"),
// which a build-time static page cannot represent. Same reasoning Prompt
// 27 already applied to the book reader/practice pages themselves; this
// page's own book description/cover/chapter list stay exactly as public
// as before, only the offline-download affordance is now gated.
export default async function BookDetailPage({ params }: { params: { id: string } }) {
  const book = getBookById(params.id);
  if (!book) notFound();

  const chapters = getChapterList(book.id);
  const user = await getCurrentUserIfPresent();
  const db = user ? getDb() : null;
  const entitled = user !== null && db !== null && (await canAccessForUser(db, user.id, { kind: 'book', bookId: book.id }));

  return (
    <div>
      <JsonLd data={bookJsonLd(book)} />
      <TrackBookPageView bookSlug={book.id} />
      <Header />
      <div className="px-4 py-4">
        <div className="flex gap-4">
          <BookCover book={book} className="w-28 shrink-0" />
          <div className="min-w-0">
            <h1 className="font-logo text-xl text-sand-light">{book.title}</h1>
            <p className="type-body text-sand/65">{book.subtitle}</p>
            <p className="mt-0.5 type-meta text-sand/65">{book.author}</p>
            <div className="mt-2">
              {/* Prompt 78: this badge used to show the static "In your
                  library" for every visitor regardless of `entitled` (computed
                  just above, already correctly gating the offline-download
                  control below) — directly contradicted by BookAccessGate's
                  "This book isn't in your library yet" one tap later. */}
              <Badge tone={entitled ? 'sand' : 'neutral'}>{entitled ? book.priceDisplay : 'Not yet unlocked'}</Badge>
            </div>
          </div>
        </div>
        <p className="mt-4 type-body leading-relaxed text-sand/70">{book.description}</p>

        {book.id === 'master-of-geomancy-vol-1' ? (
          <div className="mt-4 space-y-2">
            <h2 className="type-label uppercase tracking-widest text-sand/65">Who it’s for</h2>
            <p className="type-body leading-relaxed text-sand/70">
              Beginners and anyone who wants a grounded start in Ilm al-Raml. It needs no prior knowledge and prepares
              you for the advanced companion,{' '}
              <Link href="/books/kanzul-mikban" className="text-clay-light underline underline-offset-2">
                Kanzul Mikban
              </Link>
              .
            </p>
            <h2 className="type-label uppercase tracking-widest text-sand/65">Format</h2>
            <p className="type-body leading-relaxed text-sand/70">
              A digital book in {book.chapterCount} chapters, written in English and read inside the Truth Geomancer
              app. Owners can also download it for offline reading.
            </p>
            <h2 className="type-label uppercase tracking-widest text-sand/65">Price</h2>
            <p className="type-body leading-relaxed text-sand/70">
              Ask the author for the current price and payment details on WhatsApp.
            </p>
          </div>
        ) : null}

        {book.id === 'master-of-geomancy-vol-2' ? (
          <div className="mt-4 space-y-2">
            <h2 className="type-label uppercase tracking-widest text-sand/65">Who it’s for</h2>
            <p className="type-body leading-relaxed text-sand/70">
              Students who can already cast a chart and are ready to read one. It follows{' '}
              <Link href="/books/master-of-geomancy-vol-1" className="text-clay-light underline underline-offset-2">
                Volume 1
              </Link>
              , which teaches how to cast.
            </p>
            <h2 className="type-label uppercase tracking-widest text-sand/65">Format</h2>
            <p className="type-body leading-relaxed text-sand/70">
              A digital book in {book.chapterCount} chapters, transcribed from the author’s own teaching notebook and read
              inside the Truth Geomancer app. Owners can also download it for offline reading.
            </p>
            <h2 className="type-label uppercase tracking-widest text-sand/65">Free sample</h2>
            <p className="type-body leading-relaxed text-sand/70">
              Read one chapter free:{' '}
              <Link href="/preview/master-of-geomancy-vol-2" className="text-clay-light underline underline-offset-2">
                The accuracy of a chart
              </Link>
              .
            </p>
          </div>
        ) : null}

        <div className="mt-4">
          <WhatsAppButton message={buildBookContactMessage(book)} label="Ask about this book" variant="subtle" />
        </div>

        {book.status === 'readable' ? (
          <>
            <Link
              href={`/books/${book.id}/read`}
              className="mt-5 block rounded-xl bg-clay px-4 py-3 text-center type-body font-semibold text-ink"
            >
              Start Reading
            </Link>
            <OfflineDownloadControl bookId={book.id} entitled={entitled} />
            {!entitled ? (
              <Link
                href={`/purchase/${book.id}`}
                className="mt-3 block type-meta text-sand/65 underline underline-offset-2"
              >
                Purchase to enable offline download
              </Link>
            ) : null}
          </>
        ) : (
          <div className="mt-5 rounded-xl border border-sand/15 px-4 py-3 text-center type-body text-sand/65">
            This volume is not yet available.
          </div>
        )}

        {chapters.length > 0 ? (
          <div className="mt-6">
            <p className="mb-2 type-label uppercase tracking-widest text-sand/65">Contents</p>
            <ChapterList bookId={book.id} chapters={chapters} />
          </div>
        ) : null}
      </div>
    </div>
  );
}
