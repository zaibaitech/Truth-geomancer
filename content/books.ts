export interface Book {
  id: string;
  title: string;
  subtitle: string;
  author: string;
  description: string;
  priceDisplay: string;
  status: 'readable' | 'coming-soon';
  /** Path under /public, e.g. "/covers/foo.jpg". Falls back to a gradient
   * placeholder (coverFrom/coverTo) when not set. */
  coverImage?: string;
  coverFrom: string;
  coverTo: string;
  chapterCount: number;
  /** false = not yet released: the book is left out of BOOKS (library, search, sitemap, admin, purchase)
   * and getBookById() returns undefined, so every /books/<id> route 404s. Default true. */
  released?: boolean;
}

/** THE release switch for The Master of Geomancy, Vol. 2. Released: the book and its product are
 * live. Setting it back to false hides the book again everywhere and stops new sales and access (the product's
 * `active` flag follows it in lib/access/products.ts), so existing entitlements would stop granting too. */
export const MASTER_VOL2_RELEASED = true;

const ALL_BOOKS: Book[] = [
  {
    id: 'master-of-geomancy-vol-1',
    title: 'The Master of Geomancy',
    subtitle: 'Volume 1',
    author: 'Sheikh Abdul Basit Bayan',
    description:
      'The foundation text: the history of Ilm al-Raml, how to cast a chart by hand, the Bazdaaho arrangement of the sixteen stars, and every star’s meaning, element and sadaqah.',
    priceDisplay: 'In your library',
    status: 'readable',
    coverImage: '/covers/master-of-geomancy-vol-1.jpg',
    coverFrom: '#3a2a17',
    coverTo: '#161009',
    chapterCount: 10,
  },
  {
    id: 'kanzul-mikban',
    title: 'Kanzul Mikban',
    subtitle: 'The Knowledge of Geomancy',
    author: 'Sheikh Abdul Basit Bayan',
    description:
      'The advanced companion volume: a manuscript notebook of over 150 question-specific reading methods — travel, money, marriage, health, lost things, court cases, pregnancy, dreams, and much more — assuming you already know how to cast a chart and showing you exactly what each one means.',
    priceDisplay: 'In your library',
    status: 'readable',
    coverImage: '/covers/kanzul-mikban.jpg',
    coverFrom: '#4a2f1a',
    coverTo: '#1f1610',
    chapterCount: 153,
  },
  {
    id: 'master-of-geomancy-vol-2',
    title: 'The Master of Geomancy',
    subtitle: 'Volume 2',
    author: 'Sheikh Abdul Basit Bayan',
    description:
      'Volume I taught how to cast the chart. Volume II teaches how to read it: how to test the accuracy of a chart, uncover the sirri saael (the secret of the querent), read the stars that follow one another, and the meaning of every star in every one of the sixteen houses. It closes with methods for answering many querents from a single chart, for knowing when enemies are working against you, and for returning their harm to its sender.',
    priceDisplay: 'In your library',
    status: 'readable',
    coverImage: '/covers/master-of-geomancy-vol-2.jpg',
    coverFrom: '#4a1f14',
    coverTo: '#140a08',
    chapterCount: 26,
    released: MASTER_VOL2_RELEASED,
  },
];

/** The books the app shows and serves. Unreleased books are not in this list. */
export const BOOKS: Book[] = ALL_BOOKS.filter((book) => book.released !== false);

export function getBookById(id: string): Book | undefined {
  return BOOKS.find((b) => b.id === id);
}
