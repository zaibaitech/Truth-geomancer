// PUBLIC MODULE (reachable from client code and rendered in public HTML). The ONE free chapter of
// The Master of Geomancy, Vol. 2: Chapter One, "The Accuracy or Network of a Chart in Geomancy"
// (three short checks that a chart is sound). It is shown, unlocked, on /preview/master-of-geomancy-vol-2
// and nowhere else.
//
// This is an editorial decision that needs the author's confirmation (see the allowlist entry for it in
// tests/fixtures/publicContentAllowlist.ts). It is a copy of the same chapter in
// lib/server/content/masterOfGeomancyVol2.ts; lib/server/masterVol2Sample.test.ts fails if the two ever differ.
// To change which chapter is free, change this file, that test's chapter id, the route and the allowlist entry together.
// Spelling and phrasing are the author's own.

import type { Vol2BodyBlock } from "@/components/books/MasterVol2Body";

export interface Vol2SampleChapter {
  id: string;
  number: number;
  label: string;
  title: string;
  manuscriptPage: number;
  blocks: Vol2BodyBlock[];
}

export const VOL2_SAMPLE_CHAPTER: Vol2SampleChapter = {
  "id": "accuracy-of-a-chart",
  "number": 1,
  "label": "Chapter One",
  "title": "The Accuracy or Network of a Chart in Geomancy",
  "manuscriptPage": 1,
  "blocks": [
    {
      "t": "p",
      "paras": [
        "After casting a chart, the next thing one need to do is to check the accuracy/network of the chart before talking about interpretation of the chart. There are many ways to check this, some are as follows:"
      ]
    },
    {
      "t": "item",
      "label": "1",
      "paras": [
        "After casting the chart, check house 1. If it's a good star, then the chart is accurate."
      ]
    },
    {
      "t": "item",
      "label": "2",
      "paras": [
        "Pick h3, h5, h11 and h15 and add them. If the star is found in the chart, it means the chart is accurate and vice-versa."
      ]
    },
    {
      "t": "item",
      "label": "3",
      "paras": [
        "After casting the chart, check if any star is found in it's own house it means the chart is accurate"
      ]
    }
  ]
};
