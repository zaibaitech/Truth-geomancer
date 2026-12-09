// Public chapter metadata for The Master of Geomancy, Vol. 2. Only what navigation, search and
// source labels need: id, printed chapter number and label, title, kind and the manuscript page.
// NO chapter text lives here. The full text is in lib/server/content/masterOfGeomancyVol2.ts
// (server-only) and is delivered only after an entitlement check (lib/server/contentService.ts).
//
// Numbering follows the book: Chapters One to Twenty Six, each number once. House (1) Yussif is a section
// of Chapter Seven (so it has no number of its own); houses 2 to 16 are Chapters Eight to Twenty Two.
// Use `id` as the key, never `number`.

export type Vol2ChapterKind = "prose" | "divider" | "house";

export interface MasterVol2ChapterMeta {
  id: string;
  /** The printed chapter number, or null for a section inside a chapter (House (1) sits inside Chapter Seven). */
  number: number | null;
  /** The printed label, e.g. "Chapter Twenty Two"; empty for a section inside a chapter. */
  label: string;
  title: string;
  kind: Vol2ChapterKind;
  /** House chapters: the star whose figure is drawn beside the title (a content/stars.ts id). */
  figure?: string;
  /** House chapters: the house number (1-16). */
  house?: number;
  /** The page the chapter opens on in the original handwritten manuscript. */
  manuscriptPage: number;
}

export const VOL2_BOOK_ID = "master-of-geomancy-vol-2";
export const VOL2_BOOK_TITLE = "The Master of Geomancy";
export const VOL2_BOOK_SUBTITLE = "Volume 2";
export const VOL2_KEY_TITLE = "Key to the Sixteen Figures";

export const MASTER_VOL2_CHAPTER_META: MasterVol2ChapterMeta[] = [
  {"id": "accuracy-of-a-chart", "number": 1, "label": "Chapter One", "title": "The Accuracy or Network of a Chart in Geomancy", "kind": "prose", "manuscriptPage": 1},
  {"id": "process-and-skills-of-interpretation", "number": 2, "label": "Chapter Two", "title": "Process and Skills Involved in Interpretation of a Chart", "kind": "prose", "manuscriptPage": 2},
  {"id": "querent-testing-you", "number": 3, "label": "Chapter Three", "title": "How to Know if the Querent Has Come to Test You or Not and How to Protect Yourself from Bad People", "kind": "prose", "manuscriptPage": 5},
  {"id": "stars-in-sirri-saael", "number": 4, "label": "Chapter Four", "title": "Explanation of the Stars in Sirri Saael (Secret of the Querent/Questioner)", "kind": "prose", "manuscriptPage": 7},
  {"id": "stars-that-follow-each-other", "number": 5, "label": "Chapter Five", "title": "Trackers/Stars That Follow Each Other in a Chart", "kind": "prose", "manuscriptPage": 15},
  {"id": "stars-in-human-form", "number": 6, "label": "Chapter Six", "title": "Each Star and Its Characteristics in Its Human Form/Nature", "kind": "prose", "manuscriptPage": 22},
  {"id": "every-star-in-every-house", "number": 7, "label": "Chapter Seven", "title": "Every Star and Its Meaning in Every House in Geomancy (Izaa Mazala)", "kind": "divider", "manuscriptPage": 31},
  {"id": "house-1-yussif", "number": null, "label": "", "title": "House (1) Yussif and Its Explanation", "kind": "house", "figure": "yussif", "house": 1, "manuscriptPage": 31},
  {"id": "house-2-adam", "number": 8, "label": "Chapter Eight", "title": "House (2) Adam and Its Explanation", "kind": "house", "figure": "adam", "house": 2, "manuscriptPage": 36},
  {"id": "house-3-mahadi", "number": 9, "label": "Chapter Nine", "title": "House (3) Mahadi and Its Explanation", "kind": "house", "figure": "mahadi", "house": 3, "manuscriptPage": 42},
  {"id": "house-4-iddris", "number": 10, "label": "Chapter Ten", "title": "House (4) Iddris and Its Explanation", "kind": "house", "figure": "iddris", "house": 4, "manuscriptPage": 48},
  {"id": "house-5-ibrahim", "number": 11, "label": "Chapter Eleven", "title": "House (5) Ibrahim and Its Explanation", "kind": "house", "figure": "ibrahim", "house": 5, "manuscriptPage": 53},
  {"id": "house-6-issah", "number": 12, "label": "Chapter Twelve", "title": "House (6) Issah and Its Explanation", "kind": "house", "figure": "issah", "house": 6, "manuscriptPage": 59},
  {"id": "house-7-umar", "number": 13, "label": "Chapter Thirteen", "title": "House (7) Umar and Its Explanation", "kind": "house", "figure": "umar", "house": 7, "manuscriptPage": 65},
  {"id": "house-8-ayuba", "number": 14, "label": "Chapter Fourteen", "title": "House (8) Ayubba and Its Explanation", "kind": "house", "figure": "ayuba", "house": 8, "manuscriptPage": 71},
  {"id": "house-9-kalla-allahu", "number": 15, "label": "Chapter Fifteen", "title": "House (9) Kallah Allahu and Its Explanation", "kind": "house", "figure": "kalla-allahu", "house": 9, "manuscriptPage": 77},
  {"id": "house-10-sulemana", "number": 16, "label": "Chapter Sixteen", "title": "House (10) Sulemana and Its Explanation", "kind": "house", "figure": "sulemana", "house": 10, "manuscriptPage": 83},
  {"id": "house-11-ali", "number": 17, "label": "Chapter Seventeen", "title": "House (11) Ali and Its Explanation", "kind": "house", "figure": "ali", "house": 11, "manuscriptPage": 90},
  {"id": "house-12-nuhu", "number": 18, "label": "Chapter Eighteen", "title": "House (12) Nuhu and Its Explanation", "kind": "house", "figure": "nuhu", "house": 12, "manuscriptPage": 97},
  {"id": "house-13-hassan-hussein", "number": 19, "label": "Chapter Nineteen", "title": "House (13) Hassan & Hussein and Its Explanation", "kind": "house", "figure": "hassan-hussein", "house": 13, "manuscriptPage": 103},
  {"id": "house-14-yunus", "number": 20, "label": "Chapter Twenty", "title": "House (14) Yunus and Its Explanation", "kind": "house", "figure": "yunus", "house": 14, "manuscriptPage": 110},
  {"id": "house-15-usman", "number": 21, "label": "Chapter Twenty One", "title": "House (15) Osman and Its Explanation", "kind": "house", "figure": "usman", "house": 15, "manuscriptPage": 115},
  {"id": "house-16-musah", "number": 22, "label": "Chapter Twenty Two", "title": "House (16) Musah and Its Explanation", "kind": "house", "figure": "musah", "house": 16, "manuscriptPage": 122},
  {"id": "one-chart-many-people", "number": 23, "label": "Chapter Twenty Three", "title": "If You Want to Use One Chart and Attend to Many People", "kind": "prose", "manuscriptPage": 129},
  {"id": "enemies-working-against-you", "number": 24, "label": "Chapter Twenty Four", "title": "If One Wants to Know if His/Her Enemies Are Working Against Him/Her and How to Solve It", "kind": "prose", "manuscriptPage": 131},
  {"id": "back-to-sender", "number": 25, "label": "Chapter Twenty Five", "title": "Back to Sender in Geomancy", "kind": "prose", "manuscriptPage": 132},
  {"id": "notes-on-back-to-sender", "number": 26, "label": "Chapter Twenty Six", "title": "Important Notes About Doing Back to Sender", "kind": "prose", "manuscriptPage": 136}
];
