// Renders The Master of Geomancy, Vol. 2. A SERVER component with no state: the chapter data arrives as
// props from the reader page, which only builds this tree after the entitlement check. It must stay free of
// "use client" and must not import the server-only content module itself.
//
// Inline figures: the text carries "{{fig:<star id>}}" markers; each is drawn from the public star table
// (content/stars.ts), so no dot data is stored with the paid text.
import { Card } from "@/components/ui/Card";
import { FigureGlyph } from "@/components/raml/FigureGlyph";
import { getStarById, STARS } from "@/content/stars";

const FIG_SOURCE = "\\{\\{fig:([a-z-]+)\\}\\}";

/** The figure as it is drawn inline in the manuscript: small, vertically centred on the line. */
export function InlineFigure({ starId }: { starId: string }) {
  const star = getStarById(starId);
  if (!star) return null;
  return (
    <span
      role="img"
      aria-label={`${star.name} figure`}
      className="mx-1 inline-flex flex-col items-center justify-center align-middle"
      style={{ gap: 2 }}
    >
      {star.pattern.map((count, row) => (
        <span key={row} className="inline-flex" style={{ gap: 3, height: 5 }}>
          {Array.from({ length: count }).map((_, dot) => (
            <span key={dot} style={{ width: 5, height: 5, borderRadius: "9999px", background: "#d9b878", display: "inline-block" }} />
          ))}
        </span>
      ))}
    </span>
  );
}

/** Text with inline figures and "**bold**" runs. The manuscript's own spelling is never altered. */
export function FigureText({ text }: { text: string }) {
  return (
    <>
      {text.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
        part.startsWith("**") && part.endsWith("**") ? (
          <strong key={i} className="font-semibold text-sand-light">
            <FigureRuns text={part.slice(2, -2)} />
          </strong>
        ) : (
          <FigureRuns key={i} text={part} />
        ),
      )}
    </>
  );
}

function FigureRuns({ text }: { text: string }) {
  const parts: (string | { fig: string })[] = [];
  const re = new RegExp(FIG_SOURCE, "g");
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(text)) !== null) {
    if (m.index > last) parts.push(text.slice(last, m.index));
    parts.push({ fig: m[1] });
    last = m.index + m[0].length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return (
    <>
      {parts.map((part, i) => (typeof part === "string" ? <span key={i}>{part}</span> : <InlineFigure key={i} starId={part.fig} />))}
    </>
  );
}

function Paras({ paras }: { paras: string[] }) {
  return (
    <>
      {paras.map((text, i) => (
        <p key={i} className="manuscript-paragraph mb-3 break-words type-body leading-[1.7] text-sand/80 last:mb-0">
          <FigureText text={text} />
        </p>
      ))}
    </>
  );
}

export interface Vol2BodyBlock {
  t: "p" | "item" | "term" | "note" | "aside";
  label?: string;
  name?: string;
  fig?: string;
  paras: string[];
}

export function Vol2ChapterBody({ blocks }: { blocks: Vol2BodyBlock[] }) {
  return (
    <div className="space-y-4">
      {blocks.map((block, i) => {
        if (block.t === "item") {
          return (
            <div key={i} className="flex gap-3">
              <span className="w-7 shrink-0 text-right type-body font-semibold text-clay-light">{block.label}.</span>
              <div className="min-w-0 flex-1">
                <Paras paras={block.paras} />
              </div>
            </div>
          );
        }
        if (block.t === "term") {
          return (
            <div key={i}>
              <p className="mb-1 flex items-center gap-2 type-body font-semibold text-sand-light">
                <span className="text-clay-light">{block.label}.</span>
                <span>{block.name}</span>
                {block.fig ? <InlineFigure starId={block.fig} /> : null}
              </p>
              <Paras paras={block.paras} />
            </div>
          );
        }
        if (block.t === "note") {
          return (
            <div key={i} className="rounded-lg border-l-2 border-clay/50 bg-ink px-3 py-3">
              <p className="mb-1 type-label font-semibold uppercase tracking-widest text-clay-light">Note</p>
              <Paras paras={block.paras} />
            </div>
          );
        }
        if (block.t === "aside") {
          return (
            <p key={i} className="break-words type-body italic leading-[1.7] text-sand/65">
              <FigureText text={block.paras.join(" ")} />
            </p>
          );
        }
        return (
          <div key={i}>
            <Paras paras={block.paras} />
          </div>
        );
      })}
    </div>
  );
}

/** The figure key, drawn from the public star table. Order and row layout follow the book (read right to left). */
export function Vol2FigureKey({ intro }: { intro: string }) {
  const rows = [0, 1, 2, 3].map((r) => STARS.slice(r * 4, r * 4 + 4).reverse());
  return (
    <div>
      <p className="mb-4 type-body leading-[1.7] text-sand/80">{intro}</p>
      <div className="grid grid-cols-4 gap-2" dir="ltr">
        {rows.flat().map((star) => (
          <Card key={star.id} padding="p-2" className="flex flex-col items-center gap-1.5 text-center">
            <FigureGlyph pattern={star.pattern} size="sm" />
            <span className="type-label text-sand-light">
              <span className="text-clay-light">{star.number}</span> {star.name}
            </span>
          </Card>
        ))}
      </div>
    </div>
  );
}
