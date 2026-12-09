import Link from "next/link";
import { notFound } from "next/navigation";
import { Play, X } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { ContentGuard } from "@/components/books/ContentGuard";
import { Prose } from "@/components/books/Prose";
import { ChapterMethodPractice, ChapterPracticeLinks } from "@/components/books/ChapterMethodPractice";
import { DreamInterpretationsBody } from "@/components/books/DreamInterpretationsBody";
import { GiftVisitorFiguresBody } from "@/components/books/GiftVisitorFiguresBody";
import { BookAccessGate } from "@/components/books/BookAccessGate";
import { FigureGlyph } from "@/components/raml/FigureGlyph";
import { HatimDiagram } from "@/components/books/HatimDiagram";
import { CountingMethodDiagram } from "@/components/books/CountingMethodDiagram";
import { CancellingMethodDiagram } from "@/components/books/CancellingMethodDiagram";
import { AdditionSequenceDiagram } from "@/components/books/AdditionSequenceDiagram";
import { CompleteChartDiagram } from "@/components/books/CompleteChartDiagram";
import { BazdaahoFormulaDiagram } from "@/components/books/BazdaahoFormulaDiagram";
import { BazdaahoArrangementDiagram } from "@/components/books/BazdaahoArrangementDiagram";
import { getBookById } from "@/content/books";
import { COMPLETE_CHART_INTRO } from "@/content/manuscripts/chapterOneDiagrams";
import { DEDICATION_TITLE, INTRODUCTION_TITLE } from "@/content/manuscripts/masterOfGeomancyMeta";
import { getStarUseByStarId } from "@/content/manuscripts/starUses";
import { getHatimByStarId } from "@/content/manuscripts/hatim";
import { divineNameSourceLine } from "@/content/manuscripts/divineNameDisplay";
import { STARS, ELEMENT_LABEL, type Element } from "@/content/stars";
// Paid per-star content: server-only, read here only after the book access check above the render.
import { ELEMENT_OCCUPATIONS, STAR_NOTES } from "@/lib/server/content/starNotes";
// PROMPT 27 (protected-content migration): the actual chapter/Dedication/
// Introduction TEXT now comes from the server-only content service —
// never from a statically imported module — and is resolved per request,
// after an entitlement check, inside this Server Component. This page is
// therefore no longer statically generated (generateStaticParams removed
// below): its output genuinely differs by requester (authorized vs not),
// so it cannot be correctly pre-rendered once for everyone. See
// lib/access/README.md's content-delivery section for the full reasoning
// and lib/offline/bookOfflineUrls.ts's own comment for what this means
// for the existing offline-download feature (unaffected, no file there
// was changed).
import { canAccessForUser } from "@/lib/server/accessService";
import { getCurrentUserIfPresent } from "@/lib/server/session";
import { getDb } from "@/lib/server/db";
import { getProductAccessStatus } from "@/lib/server/purchaseStatus";
import { getPreviewStatusForUser } from "@/lib/server/previewService";
import {
  KM_CHAPTERS,
  KM_FRONT_MATTER,
  KM_OPENING_INVOCATION,
  KM_TITLE_PAGE,
} from "@/lib/server/content/kanzulMikban";
import {
  KanzulFrontMatterSections,
  KanzulTitlePage,
} from "@/components/books/KanzulFrontMatter";
import { KANZUL_ENTRIES_CONTINUED_IN_NEXT_ENTRY } from "@/lib/raml/kanzulStarText";
import { SOURCE_INCOMPLETE_NOTICE, cleanSourceText } from "@/lib/raml/customerText";
import { CHAPTERS, DEDICATION, INTRODUCTION } from "@/lib/server/content/masterOfGeomancy";
import { VOL2_CHAPTERS, VOL2_EDITION_NOTE, VOL2_KEY_INTRO } from "@/lib/server/content/masterOfGeomancyVol2";
import { VOL2_BOOK_ID, VOL2_KEY_TITLE } from "@/content/manuscripts/masterOfGeomancyVol2Meta";
import { Vol2ChapterBody, Vol2FigureKey } from "@/components/books/MasterVol2Body";

const ELEMENTS: Element[] = ["fire", "air", "water", "sand"];

// A book is one continuous vertical document, not a page per chapter — every
// chapter is a <section> stacked in reading order in the SAME scrollable
// column, anchored by its own id so links elsewhere (search, "open this
// chapter", the contents list) can jump straight to it with a plain #hash.
// There is no prev/next chapter control: reaching the end of one chapter's
// content simply means the next chapter's heading is the next thing below it.
function ChapterHeading({
  eyebrow,
  title,
  first,
}: {
  eyebrow: string;
  title: string;
  first: boolean;
}) {
  return (
    <div className={first ? "" : "mt-12 border-t border-sand/10 pt-8"}>
      {eyebrow ? (
        <p className="type-label uppercase tracking-widest text-sand/65">
          {eyebrow}
        </p>
      ) : null}
      <h2 className="font-logo text-xl leading-snug text-sand-light">
        {title}
      </h2>
    </div>
  );
}

// The Dedication and Introduction come before Chapter 1 in the source and
// carry no chapter number — neither is a chapter, so neither uses
// ChapterHeading's "Chapter N" eyebrow. The Dedication in particular reads
// as the book's own opening page (centred, unbordered) rather than as a
// section of running text.
function OpeningPage({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div>
      <p className="type-label uppercase tracking-widest text-sand/65">
        {eyebrow}
      </p>
      <h2 className="font-logo text-xl leading-snug text-sand-light">
        {title}
      </h2>
    </div>
  );
}

function ReaderHeader({ book }: { book: { id: string; title: string } }) {
  return (
    <div className="flex items-center justify-between border-b border-sand/10 px-4 py-3">
      <div className="min-w-0">
        <p className="type-label uppercase tracking-widest text-sand/65">
          Reading
        </p>
        <h1 className="truncate font-logo text-lg leading-snug text-sand-light">
          {book.title}
        </h1>
      </div>
      <Link
        href={`/books/${book.id}`}
        aria-label="Close"
        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-sand/15 text-sand/65"
      >
        <X size={16} />
      </Link>
    </div>
  );
}

function FigureBody({
  chapterId,
  paragraphs,
}: {
  chapterId: string;
  paragraphs: string[];
}) {
  if (chapterId === "dreams-and-their-interpretations") {
    return <DreamInterpretationsBody paragraphs={paragraphs} />;
  }
  return (
    <GiftVisitorFiguresBody
      paragraphs={paragraphs}
      startNumber={
        chapterId === "reading-the-gift-visitor-figures-end-of-chapter"
          ? 7
          : undefined
      }
    />
  );
}

export default async function BookReaderPage({ params }: { params: { id: string } }) {
  const book = getBookById(params.id);
  if (!book) notFound();

  // PROMPT 27: the ONE access decision for this whole book — every
  // chapter below is either fully readable (this call returned true) or
  // not rendered at all (BookAccessGate instead). No per-paragraph or
  // per-chapter check is needed because a book grant covers the whole
  // book (lib/access/products.ts); this still goes through the exact
  // same canAccess() decision function every other protected-content path
  // uses, never a second rule.
  const user = await getCurrentUserIfPresent();
  const db = getDb();
  const authorized = user !== null && (await canAccessForUser(db, user.id, { kind: "book", bookId: book.id }));

  if (!authorized) {
    const status = user !== null ? await getProductAccessStatus(db, user.id, book.id) : "none";
    const previewStatus = user !== null ? await getPreviewStatusForUser(db, user.id, book.id) : "available";
    return (
      <div className="flex flex-col">
        <ReaderHeader book={book} />
        <BookAccessGate bookTitle={book.title} productId={book.id} status={status} previewStatus={previewStatus} />
      </div>
    );
  }

  return (
    <div className="flex flex-col">
      <ReaderHeader book={book} />

      <ContentGuard
        watermarkText={`TRUTH GEOMANCER · ${book.title.toUpperCase()}`}
      >
        <div className="px-4 py-5">
          {book.id === VOL2_BOOK_ID
            ? [
                <section key="figure-key" id="figure-key" className="scroll-mt-16">
                  <OpeningPage eyebrow="Opening" title={VOL2_KEY_TITLE} />
                  <div className="mt-4">
                    <Vol2FigureKey intro={VOL2_KEY_INTRO} />
                  </div>
                </section>,
                ...VOL2_CHAPTERS.map((chapter) => (
                  <section key={chapter.id} id={chapter.id} className="scroll-mt-16">
                    <div className={chapter.label ? "mt-12 border-t border-sand/10 pt-8" : "mt-8"}>
                      {chapter.label ? <p className="type-label uppercase tracking-widest text-sand/65">{chapter.label}</p> : null}
                      <div className="flex items-start gap-3">
                        <h2 className="min-w-0 flex-1 font-logo text-xl leading-snug text-sand-light">{chapter.title}</h2>
                        {chapter.figure ? (
                          <FigureGlyph pattern={STARS.find((s) => s.id === chapter.figure)?.pattern ?? [1, 1, 1, 1]} size="sm" />
                        ) : null}
                      </div>
                      <p className="mt-1 type-meta italic text-sand/65">Manuscript page {chapter.manuscriptPage}</p>
                    </div>
                    <div className="mt-4">
                      <Vol2ChapterBody blocks={chapter.blocks} />
                    </div>
                  </section>
                )),
                <p key="edition-note" className="mt-12 border-t border-sand/10 pt-6 type-evidence italic text-sand/65">
                  {VOL2_EDITION_NOTE}
                </p>,
              ]
            : book.id === "kanzul-mikban"
            ? [
                <KanzulTitlePage key="title-page" {...KM_TITLE_PAGE} />,
                <KanzulFrontMatterSections
                  key="front-matter"
                  sections={[...KM_FRONT_MATTER, KM_OPENING_INVOCATION]}
                />,
                ...KM_CHAPTERS.map((chapter, i) => (
                <section
                  key={chapter.id}
                  id={chapter.id}
                  className="scroll-mt-16"
                >
                  <ChapterHeading
                    eyebrow={
                      chapter.number !== null ? `Chapter ${chapter.number}` : ""
                    }
                    title={chapter.title}
                    first={false}
                  />
                  <div className="mt-4">
                    {chapter.id === "dreams-and-their-interpretations" ||
                    chapter.id === "continued-from-chapter-twenty-eight" ||
                    chapter.id ===
                      "reading-the-gift-visitor-figures-end-of-chapter" ? (
                      <>
                        {/* These three bodies split the paragraph text around
                            each figure, so internal transcription markers are
                            removed first (customerText.ts); a neutral line
                            follows only if something was actually removed and
                            the passage does not simply continue in the next
                            entry of the edition. */}
                        <FigureBody
                          chapterId={chapter.id}
                          paragraphs={chapter.paragraphs.map(
                            (p) => cleanSourceText(p).text,
                          )}
                        />
                        {!KANZUL_ENTRIES_CONTINUED_IN_NEXT_ENTRY.has(chapter.id) &&
                        chapter.paragraphs.some(
                          (p) => cleanSourceText(p).removedMarker,
                        ) ? (
                          <p className="mb-5 type-evidence italic text-sand/65">
                            {SOURCE_INCOMPLETE_NOTICE}
                          </p>
                        ) : null}
                        <ChapterPracticeLinks chapterId={chapter.id} />
                      </>
                    ) : (
                      <ChapterMethodPractice
                        chapterId={chapter.id}
                        paragraphs={chapter.paragraphs}
                      />
                    )}
                  </div>
                </section>
                )),
              ]
            : [
                <section
                  key="dedication"
                  id="dedication"
                  className="scroll-mt-16"
                >
                  <OpeningPage eyebrow="Opening" title={DEDICATION_TITLE} />
                  <div className="mt-4 rounded-xl border border-sand/10 bg-ink px-4 py-5">
                    <p className="type-body text-center italic leading-relaxed text-sand/80">
                      {DEDICATION}
                    </p>
                  </div>
                </section>,
                <section
                  key="introduction"
                  id="introduction"
                  className="mt-12 scroll-mt-16 border-t border-sand/10 pt-8"
                >
                  <OpeningPage
                    eyebrow="Introduction"
                    title={INTRODUCTION_TITLE}
                  />
                  <div className="mt-4">
                    <Prose paragraphs={INTRODUCTION} />
                  </div>
                </section>,
                ...CHAPTERS.map((chapter) => (
                  <section
                    key={chapter.id}
                    id={chapter.id}
                    className="scroll-mt-16"
                  >
                    <ChapterHeading
                      eyebrow={`Chapter ${chapter.number}`}
                      title={chapter.title}
                      first={false}
                    />
                    <div className="mt-4">
                      {chapter.id === "drawing-a-chart" && chapter.body ? (
                        // The source teaches each method and immediately
                        // demonstrates it — the explanatory paragraph and its
                        // worked example belong together, not in a separate
                        // "practical examples" section at the chapter's end.
                        // chapter.body's own five paragraphs are unchanged
                        // (still [intro, Counting Method, Cancelling Method,
                        // Banaat/Daughters, chart-building]); only how they
                        // are interleaved with the diagrams below changed.
                        <>
                          <Prose paragraphs={[chapter.body[0]]} />

                          <div className="mt-5">
                            <p className="type-label uppercase tracking-widest text-sand/65">
                              The Counting Method
                            </p>
                            <div className="mt-3">
                              <Prose paragraphs={[chapter.body[1]]} />
                            </div>
                            <div className="mt-4">
                              <CountingMethodDiagram />
                            </div>
                            <Link
                              href="/books/master-of-geomancy-vol-1/practice/counting-method"
                              className="mt-3 flex min-h-[44px] w-fit items-center gap-1.5 rounded-full border border-clay/30 px-3.5 py-1.5 type-evidence font-medium text-clay-light"
                            >
                              <Play size={13} aria-hidden /> Try the Counting Method
                            </Link>
                          </div>

                          <div className="mt-6">
                            <p className="type-label uppercase tracking-widest text-sand/65">
                              The Cancelling Method
                            </p>
                            <div className="mt-3">
                              <Prose paragraphs={[chapter.body[2]]} />
                            </div>
                            <div className="mt-4">
                              <CancellingMethodDiagram />
                            </div>
                            <Link
                              href="/books/master-of-geomancy-vol-1/practice/cancelling-method"
                              className="mt-3 flex min-h-[44px] w-fit items-center gap-1.5 rounded-full border border-clay/30 px-3.5 py-1.5 type-evidence font-medium text-clay-light"
                            >
                              <Play size={13} aria-hidden /> Try the Cancelling Method
                            </Link>
                          </div>

                          <div className="mt-6">
                            <Prose paragraphs={chapter.body.slice(3)} />
                            <div className="mt-4">
                              <p className="type-label uppercase tracking-widest text-sand/65">
                                Adding Stars: From Mothers to the Full Chart
                              </p>
                              <div className="mt-2">
                                <AdditionSequenceDiagram />
                              </div>
                            </div>
                          </div>

                          <div className="mt-6">
                            <p className="type-label uppercase tracking-widest text-sand/65">
                              The Complete Chart
                            </p>
                            <p className="mt-2 italic type-body text-sand-light">
                              {COMPLETE_CHART_INTRO}
                            </p>
                            <div className="mt-3">
                              <CompleteChartDiagram />
                            </div>
                          </div>
                        </>
                      ) : chapter.body ? (
                        <Prose paragraphs={chapter.body} />
                      ) : null}

                      {chapter.id === "bazdaaho-method" ? (
                        <div className="mt-5 space-y-6">
                          <div>
                            <p className="type-label uppercase tracking-widest text-sand/65">
                              The Bazdaaho Formula
                            </p>
                            <div className="mt-2">
                              <BazdaahoFormulaDiagram />
                            </div>
                          </div>
                          <div>
                            <p className="type-label uppercase tracking-widest text-sand/65">
                              The Complete Bazdaaho Arrangement
                            </p>
                            <div className="mt-2">
                              <BazdaahoArrangementDiagram />
                            </div>
                          </div>
                        </div>
                      ) : null}

                      {chapter.id === "stars-and-symbols" ? (
                        <div className="mt-4 grid grid-cols-2 gap-3">
                          {STARS.map((star) => (
                            <Card
                              key={star.id}
                              className="flex items-center gap-3"
                            >
                              <FigureGlyph pattern={star.pattern} size="sm" />
                              <div>
                                <p className="type-body font-medium text-sand-light">
                                  {star.name}
                                </p>
                                <p className="type-label text-sand/65">
                                  {ELEMENT_LABEL[star.element]}
                                </p>
                              </div>
                            </Card>
                          ))}
                        </div>
                      ) : null}

                      {chapter.id === "stars-in-the-chart" ? (
                        <div className="mt-4 space-y-4">
                          <p className="rounded-xl border border-sand/10 bg-ink px-3 py-2.5 type-evidence text-sand/70">
                            The paragraphs below are the manuscript’s own
                            wording for each star, restored from the source
                            pages, followed by its hand-drawn Hatim. Every
                            bordering cell of all sixteen Hatim diagrams is a
                            manuscript-verified value — see{" "}
                            <a
                              href="#stars-in-the-chart-notes"
                              className="underline underline-offset-2 text-clay-light"
                            >
                              the note at the end of this chapter
                            </a>{" "}
                            for how each cell was confirmed.
                          </p>
                          {STARS.map((star) => {
                            const use = getStarUseByStarId(star.id);
                            const hatim = getHatimByStarId(star.id);
                            return (
                              <Card
                                key={star.id}
                                id={star.id}
                                className="scroll-mt-16"
                              >
                                <div className="flex items-center gap-3">
                                  <FigureGlyph
                                    pattern={star.pattern}
                                    size="sm"
                                  />
                                  <div>
                                    <h3 className="font-logo type-method text-sand-light">
                                      {star.name}
                                    </h3>
                                    {use ? (
                                      <p className="type-label text-sand/65">
                                        Entry {use.entryNumber} of 16 · page{" "}
                                        {use.sourcePage}
                                      </p>
                                    ) : null}
                                  </div>
                                </div>

                                {use ? (
                                  <div className="mt-3 space-y-3">
                                    <div>
                                      <Badge tone="fire">
                                        House 6 · Illness
                                      </Badge>
                                      <p className="mt-1.5 type-body leading-relaxed text-sand/70">
                                        {use.house6Text}
                                      </p>
                                    </div>
                                    <div>
                                      <Badge tone="sand">
                                        House 2 · Wealth
                                      </Badge>
                                      <p className="mt-1.5 type-body leading-relaxed text-sand/70">
                                        {use.house2Text}
                                      </p>
                                    </div>
                                    {use.notes.length > 0 ? (
                                      <p className="type-evidence italic text-sand/65">
                                        {use.notes.join(" ")}
                                      </p>
                                    ) : null}
                                    {use.sourceAmbiguity ? (
                                      <p className="rounded-lg border border-sand/10 bg-ink px-2.5 py-2 type-label text-sand/65">
                                        Source note: {use.sourceAmbiguity}
                                      </p>
                                    ) : null}
                                    {(() => {
                                      const sourceLine = divineNameSourceLine(
                                        use.invocation,
                                      );
                                      return (
                                        <div className="rounded-lg border border-sand/10 bg-ink px-3 py-2.5">
                                          <p className="type-label uppercase tracking-widest text-sand/65">
                                            Divine Name
                                          </p>
                                          {use.invocation ? (
                                            <p
                                              className="type-body text-sand-light"
                                              dir="rtl"
                                              lang="ar"
                                            >
                                              {use.invocation.arabic}
                                            </p>
                                          ) : null}
                                          {sourceLine.hasSourceValue ? (
                                            <p className="mt-1 type-label text-sand/65">
                                              Source value:{" "}
                                              {sourceLine.sourceValue}
                                            </p>
                                          ) : null}
                                          <p className="mt-0.5 type-evidence text-sand/65">
                                            {sourceLine.caption}
                                          </p>
                                        </div>
                                      );
                                    })()}
                                  </div>
                                ) : (
                                  <div className="mt-3">
                                    <div>
                                      <Badge tone="fire">
                                        House 6 · Illness
                                      </Badge>
                                      <p className="mt-1.5 type-body leading-relaxed text-sand/70">
                                        {STAR_NOTES[star.id].house6.meaning}
                                      </p>
                                    </div>
                                    <div className="mt-2">
                                      <Badge tone="sand">
                                        House 2 · Wealth
                                      </Badge>
                                      <p className="mt-1.5 type-body leading-relaxed text-sand/70">
                                        {STAR_NOTES[star.id].house2.meaning}
                                      </p>
                                    </div>
                                  </div>
                                )}

                                {hatim ? (
                                  <div className="mt-4 border-t border-sand/10 pt-3">
                                    <p className="mb-2 type-label uppercase tracking-widest text-sand/65">
                                      Hatim
                                    </p>
                                    <HatimDiagram
                                      hatim={hatim}
                                      starName={star.name}
                                    />
                                    <p className="mt-2 type-label uppercase tracking-widest text-sand/65">
                                      Source
                                    </p>
                                    <p className="type-evidence text-sand/65">
                                      Hatim reproduced from the manuscript
                                      source.
                                    </p>
                                  </div>
                                ) : null}
                              </Card>
                            );
                          })}
                          <p
                            id="stars-in-the-chart-notes"
                            className="scroll-mt-16 type-evidence text-sand/65"
                          >
                            Three bordering cells (٣/3, ١/1, ٢/2) are identical
                            across all sixteen diagrams and were the first
                            confirmed, by shape alone. The remaining five cells
                            per diagram — including the hooked mark that recurs
                            in the bottom-middle cell of every diagram, which
                            earlier passes could not confidently read from
                            photographs — were confirmed directly against the
                            original manuscript. Every number shown is a
                            manuscript-read value, not calculated from another
                            star or from a formula.
                          </p>
                        </div>
                      ) : null}

                      {chapter.id === "element-arrangement" ? (
                        <div className="mt-4 space-y-5">
                          {ELEMENTS.map((el) => (
                            <div key={el}>
                              <Badge tone={el}>{ELEMENT_LABEL[el]}</Badge>
                              <div className="mt-2 grid grid-cols-4 gap-2">
                                {STARS.filter((s) => s.element === el).map(
                                  (s) => (
                                    <div
                                      key={s.id}
                                      className="flex flex-col items-center gap-1 rounded-xl border border-sand/10 py-3"
                                    >
                                      <FigureGlyph
                                        pattern={s.pattern}
                                        size="sm"
                                      />
                                      <span className="type-label text-sand/65">
                                        {s.name}
                                      </span>
                                    </div>
                                  ),
                                )}
                              </div>
                            </div>
                          ))}
                        </div>
                      ) : null}

                      {chapter.id === "elements-and-occupations" ? (
                        <div className="mt-4 space-y-4">
                          {ELEMENTS.map((el) => (
                            <Card key={el}>
                              <Badge tone={el}>{ELEMENT_LABEL[el]}</Badge>
                              <p className="mt-2 type-body font-medium text-sand-light">
                                {STARS.filter((s) => s.element === el)
                                  .map((s) => s.name)
                                  .join(", ")}
                              </p>
                              <p className="mt-2 type-body leading-relaxed text-sand/70">
                                {ELEMENT_OCCUPATIONS[el]}
                              </p>
                            </Card>
                          ))}
                        </div>
                      ) : null}

                      {chapter.id === "star-sadaqah" ? (
                        <div className="mt-4 space-y-3">
                          {STARS.map((star) => (
                            <Card
                              key={star.id}
                              className="flex items-center gap-3"
                            >
                              <FigureGlyph pattern={star.pattern} size="sm" />
                              <div>
                                <p className="type-body font-medium text-sand-light">
                                  {star.name}
                                </p>
                                <p className="type-body text-sand/70">
                                  {STAR_NOTES[star.id].sadaqah.offering}
                                </p>
                                <p className="type-label text-sand/65">
                                  {STAR_NOTES[star.id].sadaqah.day}
                                </p>
                              </div>
                            </Card>
                          ))}
                        </div>
                      ) : null}
                    </div>
                  </section>
                )),
              ]}
        </div>
      </ContentGuard>
    </div>
  );
}
