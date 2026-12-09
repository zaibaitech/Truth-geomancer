// SERVER-ONLY. The complete, paid text of The Master of Geomancy, Vol. 2 (chapter bodies, the figure
// key's introduction and the edition note), transcribed from the author's handwritten manuscript (136
// pages). Never import this from a client-reachable module: it is read only by
// lib/server/contentService.ts, after an entitlement check, and by the reader Server Component after
// the same check. The leak guards (tests/guards) treat this text as protected.
//
// The author's phrasing and grammar are kept as transcribed ("talks about", "one need to", ...), and so are her
// names and transliterations ("Ayubba", "Kallah Allahu", "Osman", "sadaka", "shaa Allah", ...). At the owner's
// request, obvious SPELLING mistakes are corrected: "chat" -> "chart" (the manuscript writes "chat" throughout)
// and the typos listed in lib/server/masterVol2Access.test.ts (e.g. "enemity", "consiquence", "depts").
//
// Inline figures: "{{fig:<star id>}}" marks a figure drawn in the text. <star id> is a content/stars.ts
// id, and the reader draws the figure from that public table, so no dot data is stored here.
//
// Blocks: p = paragraph, item = numbered item (label as printed; several paragraphs possible),
// term = numbered heading followed by its description (Chapter Six), note = boxed "Note:",
// aside = an italic editorial line. "**…**" marks bold text (the lead-in clause of each house entry).

export type Vol2Block =
  | { t: "p"; paras: string[] }
  | { t: "item"; label: string; paras: string[] }
  | { t: "term"; label: string; name: string; fig: string; paras: string[] }
  | { t: "note"; paras: string[] }
  /** An editorial line, in italics (used where the manuscript gives no entry for a house). */
  | { t: "aside"; paras: string[] };

export interface Vol2Chapter {
  id: string;
  /** The printed chapter number, or null for a section inside a chapter (House (1) sits inside Chapter Seven). */
  number: number | null;
  /** The printed label, e.g. "Chapter Twenty Two"; empty for a section inside a chapter. */
  label: string;
  title: string;
  kind: "prose" | "divider" | "house";
  figure?: string;
  house?: number;
  manuscriptPage: number;
  blocks: Vol2Block[];
}

export const VOL2_KEY_INTRO =
  "The sixteen stars in the Bazdaaho order set out in Volume 1, read from right to left. Many figures in this volume are drawn without their name written beside them; this key identifies them.";

export const VOL2_EDITION_NOTE =
  "Transcribed from the author’s handwritten manuscript (136 pages). Phrasing is the author’s own; obvious spelling mistakes (such as “chat” for “chart”) have been corrected. Each chapter opening gives the page it starts on in the original manuscript.";

export const VOL2_CHAPTERS: Vol2Chapter[] = [
  {
    "id": "accuracy-of-a-chart",
    "number": 1,
    "label": "Chapter One",
    "title": "The Accuracy or Network of a Chart in Geomancy",
    "kind": "prose",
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
  },
  {
    "id": "process-and-skills-of-interpretation",
    "number": 2,
    "label": "Chapter Two",
    "title": "Process and Skills Involved in Interpretation of a Chart",
    "kind": "prose",
    "manuscriptPage": 2,
    "blocks": [
      {
        "t": "p",
        "paras": [
          "To interpret a chart, one need to know the process and skills involved. Some are as follows."
        ]
      },
      {
        "t": "item",
        "label": "1",
        "paras": [
          "After casting the chart, check the network/accuracy of the chart. This will help you to know that, there is network between you and the person's life or soul and anything you see and say from the chart will be right."
        ]
      },
      {
        "t": "item",
        "label": "2",
        "paras": [
          "Confirming your mind if what you are going to say will be right or not, will the querent confirm all or not. After casting the chart, pick h1, h3, h7 and h14 and add them. If the star is found in the chart then anything you say will be right about the querent."
        ]
      },
      {
        "t": "item",
        "label": "3",
        "paras": [
          "Check if the querent is sent by someone. Pick h1, h7, h3 and h14 and add them, after casting the chart, if it's found in the chart, he/she is not sent by anyone but if it's not found in the chart, it means he/she is sent by someone. If he/she is sent, then check if it's male or female. Pick h1 and h5 and add them. If the star is a male star then it's a male and if it's female star too it's female."
        ]
      },
      {
        "t": "item",
        "label": "4",
        "paras": [
          "Check the Sirri Saael (the secret of the querent). Check in the chart how many houses are confirming what the Sirri Saael is talking about. This helps you to be more confident in the interpretation. To check the Sirri Saael, pick h1, h5, h9 and h13 and add them. Also, you can add Yussif {{fig:yussif}} to any star found in house one. The star you will get is the Sirri Saael."
        ]
      },
      {
        "t": "item",
        "label": "5",
        "paras": [
          "Check the consequence of the chart. After checking the above, also check the h16 if it's a good star his/her future or life will be good but if it's a bad star, he/she needs more prayers. To check the consequence of a chart, pick h1, h12, h8 and h9 and add them. If it's a good star, it's going to be well and vice-versa."
        ]
      },
      {
        "t": "item",
        "label": "6",
        "paras": [
          "Check the number of good stars in the chart. If they are more than the bad stars, it means the chart will be talking goods things about the querent, and vice-versa."
        ]
      },
      {
        "t": "item",
        "label": "7",
        "paras": [
          "In interpretation, it's not a must to get the Sirri Saael. Check in the chart, pick the houses that you understand very well and use them to talk to the querent."
        ]
      }
    ]
  },
  {
    "id": "querent-testing-you",
    "number": 3,
    "label": "Chapter Three",
    "title": "How to Know if the Querent Has Come to Test You or Not and How to Protect Yourself from Bad People",
    "kind": "prose",
    "manuscriptPage": 5,
    "blocks": [
      {
        "t": "item",
        "label": "1",
        "paras": [
          "After casting the chart, pick h9 and h12 and add them.",
          "If it's a good star, he/she did not come to test you or have bad intentions. If it's middle good star, he/she has doubt about you if you are good enough to help him/her but if it's a bad star, he/she has come to test you to know how active you are in spirits."
        ]
      },
      {
        "t": "item",
        "label": "2",
        "paras": [
          "After casting the chart, check house (10), if ({{fig:kalla-allahu}}) is found there or ({{fig:ayuba}}) is found in house (11) it means she/he has come to test you."
        ]
      },
      {
        "t": "note",
        "paras": [
          "Recite Ayatul-Kursiyu 9x and spit in your 2 palms and rub it on your head and face, in sha Allah nothing will happen to you."
        ]
      }
    ]
  },
  {
    "id": "stars-in-sirri-saael",
    "number": 4,
    "label": "Chapter Four",
    "title": "Explanation of the Stars in Sirri Saael (Secret of the Querent/Questioner)",
    "kind": "prose",
    "manuscriptPage": 7,
    "blocks": [
      {
        "t": "p",
        "paras": [
          "After checking the Sirri Saael, if you get:"
        ]
      },
      {
        "t": "item",
        "label": "1",
        "paras": [
          "Yussif {{fig:yussif}}, it means he/she is asking about the life of himself/herself, husband/wife, child or pregnancy; it also talks about enmity in the family. It talks about sadness and sorrow."
        ]
      },
      {
        "t": "item",
        "label": "2",
        "paras": [
          "If it's Adam {{fig:adam}}, it means he/she is asking about money, business, debts, financial problem, it talks about lost of money or child. It talks about selling of a property."
        ]
      },
      {
        "t": "item",
        "label": "3",
        "paras": [
          "If it's Mahadi {{fig:mahadi}}, it talks about family relationship or relatives, it talks about love relationship or marriage. It talks about the state of a work governance or term of office. It talks about good stranger that's coming or good news."
        ]
      },
      {
        "t": "item",
        "label": "4",
        "paras": [
          "If it's Iddris {{fig:iddris}}, it talks one household, father, mother, in-laws, it talks about husband and wife. It talks about a marriage contract that includes dowry/bride-price written document or money that one collect after the marriage contract is expired or when there's a divorce."
        ]
      },
      {
        "t": "item",
        "label": "5",
        "paras": [
          "If it's Ibrahim {{fig:ibrahim}}, it means he/she is about pregnancy or child-birth or children. It about traveling or moving from one place to another. It talks about the lost of a family member, child or money that is missing and difficult to be found again."
        ]
      },
      {
        "t": "item",
        "label": "6",
        "paras": [
          "If it is Issah {{fig:issah}}, it talks about sickness or sick-person. It talks about a lot of lost in a business or lost of someone or something. It talks about flood, prison/cells or court-case."
        ]
      },
      {
        "t": "item",
        "label": "7",
        "paras": [
          "If it is Umar {{fig:umar}}, it talks about relationship or marriage problems. It talks about rivalries, envy and jealousy. It talks about theft issues, fight/war or trouble makers. It talks about fear and sadness. It also talks about bleeding in a chart when it repeats twice or thrice in a chart."
        ]
      },
      {
        "t": "item",
        "label": "8",
        "paras": [
          "If it is Ayubba {{fig:ayuba}}, it talks about death, funerals, heartbreaks and sadness, it talks about the returning of something that has been lost for a long-time. It talks about enmity around you when it repeats in a chart. If it repeats or found in the first 4 houses (Umuhat) or second 4 houses, it means your enemies are closer to you and can easily harm you."
        ]
      },
      {
        "t": "item",
        "label": "9",
        "paras": [
          "If it is Kallah Allahu {{fig:kalla-allahu}}, it talks about traveling or expectation of a visitor. It talks about movement of someone/something from place to another in good cause. It talks about a divorce, running away of your wife/husband, work and non of them return back if they leave."
        ]
      },
      {
        "t": "item",
        "label": "10",
        "paras": [
          "If it is Sulemana {{fig:sulemana}}, it talks about leadership, ranks, chieftaincy titles or issues, it talks about work or job searching. It talks about double-dating or polygamy. It talks about how great someone will be in future"
        ]
      },
      {
        "t": "item",
        "label": "11",
        "paras": [
          "If it is Ali {{fig:ali}}, it talks about a lot of expectations in life. It talks about the returning of something or someone (wife/husband) it talks about a visitor you are expecting. It talks a relationship that doesn't end well or will not end well at the end. It talks about traveling that will not happen soon."
        ]
      },
      {
        "t": "item",
        "label": "12",
        "paras": [
          "If it is Nuhu {{fig:nuhu}}, it talks about enmity, envy and jealousy, rivalries, financial problems or business losts. It talks about family problems or relationship problems. It talks about a fight/war that will cause more problems in town."
        ]
      },
      {
        "t": "item",
        "label": "13",
        "paras": [
          "If it is Hassan & Hussein {{fig:hassan-hussein}}, it talks about bad lucks, hardship, breaking-heart, it talks about traveling that's not good. It talks about a divorce or leaving his/her marriage. It talks about two things at the same time. It talks about a long time sickness on someone that may not survive."
        ]
      },
      {
        "t": "item",
        "label": "14",
        "paras": [
          "If it is Yunus {{fig:yunus}}, it talks about denial of property or inheritance, ownership of something. It talks about getting money or a place where there is gold. It talks about stealing or lost of something. It talks about pregnancy."
        ]
      },
      {
        "t": "item",
        "label": "15",
        "paras": [
          "If it is Osman {{fig:usman}}, it talks about success, weighing or scaling of 2 or more things to choose the right one. It talks about the greatness of someone. It talks about court case, police or chieftaincy case."
        ]
      },
      {
        "t": "item",
        "label": "16",
        "paras": [
          "If it is Musah {{fig:musah}}, it talks about a group of people that planned to do something together. It talks about family pressure. It talks about fight/argument among people. It talks about sadness in one's life. It talks about love relationship, it talks about hardship in one's life."
        ]
      }
    ]
  },
  {
    "id": "stars-that-follow-each-other",
    "number": 5,
    "label": "Chapter Five",
    "title": "Trackers/Stars That Follow Each Other in a Chart",
    "kind": "prose",
    "manuscriptPage": 15,
    "blocks": [
      {
        "t": "p",
        "paras": [
          "When stars follow each other in a chart e.g. {{fig:yussif}} {{fig:yussif}} follow each other in house 5 and house 6, or {{fig:mahadi}} {{fig:mahadi}} following each other in h7 and h8, this has a lot of meaning. Some are as follows:"
        ]
      },
      {
        "t": "item",
        "label": "1",
        "paras": [
          "{{fig:yussif}} {{fig:yussif}} – It talks about good news of two brothers or something is on the way coming, it also talks about death of a lady or female kid. It talks about miscarriage or abdominal pain. It talks about enmity sickness (Sihir). Do the sadaka of a red cock, red abaya/jalabiya and red money"
        ]
      },
      {
        "t": "item",
        "label": "2",
        "paras": [
          "{{fig:adam}} {{fig:adam}} – It talks about money or financial help that will soon come to you. It talks about a business trip that's very profitable. It talks about two people fighting over money. It talks about a good stranger that will be visiting you. Do the sadaka of money, any amount you have."
        ]
      },
      {
        "t": "item",
        "label": "3",
        "paras": [
          "{{fig:mahadi}} {{fig:mahadi}} – It talks about an old funeral or the death of your relative. It talks about good news or good strangers that will be coming to you soon. It talks about a lady with high rank or position in a work/company that's in your life."
        ]
      },
      {
        "t": "item",
        "label": "4",
        "paras": [
          "{{fig:iddris}} {{fig:iddris}} – It talks about burning of a place, house or town and putting off the fire will be difficult. It talks about flood that will happen somewhere from far away. It talks about news that will soon come to you. Do the sadaka of one drum of water to a needy."
        ]
      },
      {
        "t": "item",
        "label": "5",
        "paras": [
          "{{fig:ibrahim}} {{fig:ibrahim}} – It talks about pregnancy, child-birth or children. It talks about a fight between couples. It talks about much rain or flood in an area or town. It talks about a lot of money in future."
        ]
      },
      {
        "t": "item",
        "label": "6",
        "paras": [
          "{{fig:issah}} {{fig:issah}} – It talks about a calamity or bad news. It talks about sihir (magic) sickness or fight among people. Do the sadaka of a raw (uncooked) food and any amount of money to the needy."
        ]
      },
      {
        "t": "item",
        "label": "7",
        "paras": [
          "{{fig:umar}} {{fig:umar}} – It talks about a strong financial problem. It talks about a fight between lovers in a relationship or marriage. It talks about a calamity or bad news from someone dark in color."
        ]
      },
      {
        "t": "item",
        "label": "8",
        "paras": [
          "{{fig:ayuba}} {{fig:ayuba}} – It talks about bad news, financial blockages, conflicts and calamities, it talks about sadness and sickness. Do the sadaka of a black goat."
        ]
      },
      {
        "t": "item",
        "label": "9",
        "paras": [
          "{{fig:kalla-allahu}} {{fig:kalla-allahu}} – It talks about long journey. It talks about huge sum of money that's coming. It talks about traveling abroad or visiting the holy Kaabah."
        ]
      },
      {
        "t": "item",
        "label": "10",
        "paras": [
          "{{fig:sulemana}} {{fig:sulemana}} – It talks about pregnancy, it talks about high positions in a company or workplace. It talks about chieftaincy titles, it talks about twins or 2 things at the same time."
        ]
      },
      {
        "t": "item",
        "label": "11",
        "paras": [
          "{{fig:ali}} {{fig:ali}} – It talks about rainfall. It talks about money, it talks about business that's good. It talks about self dependent."
        ]
      },
      {
        "t": "item",
        "label": "12",
        "paras": [
          "{{fig:nuhu}} {{fig:nuhu}} – It talks about good news or money that will soon come to you. It talks about a worker or servant that will run away, it talks about a fight or argument among a group of people."
        ]
      },
      {
        "t": "item",
        "label": "13",
        "paras": [
          "{{fig:hassan-hussein}} {{fig:hassan-hussein}} – It talks about a fight, miscarriage, financial problems. It also talks about a successful life after one has gone through a lot of hardship. It talks about a relationship that mostly doesn't end well."
        ]
      },
      {
        "t": "item",
        "label": "14",
        "paras": [
          "{{fig:yunus}} {{fig:yunus}} – It talks about miscarriages, bleeding, or abdominal pain, it talks about stomach pain. It talks about a fight between two people. It talks about the death of a baby. It talks about an incoming money."
        ]
      },
      {
        "t": "item",
        "label": "15",
        "paras": [
          "{{fig:usman}} {{fig:usman}} – It talks about how wealthy the querent will be in future. It talks about the querent prayers been answered. It talks about child-birth problems. Do the sadaka of a new calabash and any amount of money you have."
        ]
      },
      {
        "t": "item",
        "label": "16",
        "paras": [
          "{{fig:musah}} {{fig:musah}} – It talks about short lifespan of the person. Do the sadaka of a red goat. It talks about crowds like congregation in a church or mosque, Jomaza etc. It also talks about the separation of people."
        ]
      }
    ]
  },
  {
    "id": "stars-in-human-form",
    "number": 6,
    "label": "Chapter Six",
    "title": "Each Star and Its Characteristics in Its Human Form/Nature",
    "kind": "prose",
    "manuscriptPage": 22,
    "blocks": [
      {
        "t": "term",
        "label": "1",
        "name": "Yussif",
        "fig": "yussif",
        "paras": [
          "It is a male star with high ambition, yellow or fair in color with sweet and pretty face. Small head, blue or white eyes. Most of them have defected or broken teeth, they have weak body with small feet. They talk much but in silence."
        ]
      },
      {
        "t": "term",
        "label": "2",
        "name": "Adam",
        "fig": "adam",
        "paras": [
          "It is a male star, fair or chocolate color. Small head and sweet face, have little hairs, broad shoulders, broad chest, heavy waist with big/huge body. Wide feet and big buttock with thick legs. Most of them like to do business."
        ]
      },
      {
        "t": "term",
        "label": "3",
        "name": "Mahadi",
        "fig": "mahadi",
        "paras": [
          "It is a female star, fair in color, well loved and respected, very beautiful looking with medium body size. Big head and large face. Small waist, small thighs and small buttocks and small feet. Little religious and a lot of immoralities. Easily get angry and have hatred for people."
        ]
      },
      {
        "t": "term",
        "label": "4",
        "name": "Iddris",
        "fig": "iddris",
        "paras": [
          "It is a female star, white in color, big head, dark blue eyes with rounded face, wide shoulders, long fore-arms, thin waist and legs with large feet, don't talk much, fearful and timid. Very shy and most of them find it difficult to get married or get a stable relationship."
        ]
      },
      {
        "t": "term",
        "label": "5",
        "name": "Ibrahim",
        "fig": "ibrahim",
        "paras": [
          "It is a male star, white in color, small head and face. Small waist, small buttocks with thin legs and feet. Slim body with defected eye mostly."
        ]
      },
      {
        "t": "term",
        "label": "6",
        "name": "Issah",
        "fig": "issah",
        "paras": [
          "It is a male star, white to yellow in color. Very dark and wide eyes. Medium hight, mostly have chicken pox scars or marks on the face with rounded face. Broad shoulders and small waist and thighs. Wide feet, small head. It is one of the baddest star in geomancy."
        ]
      },
      {
        "t": "term",
        "label": "7",
        "name": "Umar",
        "fig": "umar",
        "paras": [
          "It is a male star dignified and well respected, talks a lot, very violent and jealous, fair in complexion, medium height, big head and small neck. Heavy waist, buttocks, thighs, legs and large feet. It is one of the baddest star in geomancy."
        ]
      },
      {
        "t": "term",
        "label": "8",
        "name": "Ayubba",
        "fig": "ayuba",
        "paras": [
          "It is female star, very friendly and approachable, very in color. Very huge body, big head and rounded face, broad shoulders, wide chest, big stomach and large waist, heavy thighs and legs with small feet."
        ]
      },
      {
        "t": "term",
        "label": "9",
        "name": "Kalla Allahu",
        "fig": "kalla-allahu",
        "paras": [
          "It is a male star, medium hight, beautiful face and brown or chocolate in color. Small head and small face with short forearms, huge stomach. Big buttocks (nyash), heavy thighs and legs. Wide feet. Audible speaker, very respectful and respected. Very kind and brave. Very jealous in their marriages."
        ]
      },
      {
        "t": "term",
        "label": "10",
        "name": "Sulemana",
        "fig": "sulemana",
        "paras": [
          "It is a female star, very dark color, short and thick, small face, short neck and wide chest. Huge stomach, wide waist, thighs and legs with small feet. Defected eyes and mostly negative minded or hold grudges all the time, like leadership. It talks about dark places and graves."
        ]
      },
      {
        "t": "term",
        "label": "11",
        "name": "Ali",
        "fig": "ali",
        "paras": [
          "It is a male star, medium height, big head and rounded face. Little thighs, legs and huge feet. Small chest and stomach. Thin waist and buttocks. Love to talk all the time. Very brave and clever. Beautiful mixed color. Have a lot of expectations in life."
        ]
      },
      {
        "t": "term",
        "label": "12",
        "name": "Nuhu",
        "fig": "nuhu",
        "paras": [
          "It is a female star, chocolate in color, medium height, big head and wide face. Black eyes with eyebrows, broad shoulders and chest with slim waist and thin thighs and legs, small feet. Very playful and full of sense of humor/entertaining, loves sex a lot and most of them are prostitutes/womanizers."
        ]
      },
      {
        "t": "term",
        "label": "13",
        "name": "Hassan & Hussein",
        "fig": "hassan-hussein",
        "paras": [
          "It is a male star, very tall and upright, small head with slim body yellowish to white in color, small face and short arms, light waist, thighs, legs and wide feet with defected legs or naturally defected bodied. Most of them are not mentally stable."
        ]
      },
      {
        "t": "term",
        "label": "14",
        "name": "Yunus",
        "fig": "yunus",
        "paras": [
          "It is a female star, fair in color, very light body and not tall, small head with rounded face, blue eyes with little side burnt on her cheek, broad shoulders, small waist, thighs, legs and feet. Keeps things to herself/very secretive, shakes a lot, talks about denials mostly and very tempered."
        ]
      },
      {
        "t": "term",
        "label": "15",
        "name": "Osman/Uthman",
        "fig": "usman",
        "paras": [
          "It is a female star, medium height, pink/fair in color, big head with rounded face. Wide shoulders, small neck and big buttocks, huge thighs, small legs and feet, very strong and active all the time. Very respectful and always like to mingle with people. Well respected and mostly from a king/queens family. They love leadership and mostly don't marry poor or ordinary people."
        ]
      },
      {
        "t": "term",
        "label": "16",
        "name": "Musah",
        "fig": "musah",
        "paras": [
          "It is a male star, very tall and huge bodied, big head and face, very dark in color, dark eyes and broad shoulders, huge waist, big buttocks, heavy thighs, legs and feet. Love to mingle with people no matter their ranks levels in life, beautiful face, very cool patient enough, very kind hearted and mostly not active in doing things."
        ]
      }
    ]
  },
  {
    "id": "every-star-in-every-house",
    "number": 7,
    "label": "Chapter Seven",
    "title": "Every Star and Its Meaning in Every House in Geomancy (Izaa Mazala)",
    "kind": "divider",
    "manuscriptPage": 31,
    "blocks": []
  },
  {
    "id": "house-1-yussif",
    "number": null,
    "label": "",
    "title": "House (1) Yussif and Its Explanation",
    "kind": "house",
    "figure": "yussif",
    "house": 1,
    "manuscriptPage": 31,
    "blocks": [
      {
        "t": "item",
        "label": "1",
        "paras": [
          "**When Yussif {{fig:yussif}} is found in h1**, it talks about sadness, long life, enmity, lost of something, traveling that is good & a stranger (man) that will visit you soon."
        ]
      },
      {
        "t": "item",
        "label": "2",
        "paras": [
          "{{fig:yussif}} **If Yussif is found in h2**, it talks about financial problems, lost of money or will send money to someone, it talks about bad relationship, you will be given another man's child or pregnancy, you will meet your helper in your travelings."
        ]
      },
      {
        "t": "item",
        "label": "3",
        "paras": [
          "{{fig:yussif}} **If yussif is found in h3**, it talks about heart sickness or chest pain, heart beat all the time, fear or sadness, it talks about bad relationship, the lady you are in the relationship with, your partner might be dragging with someone like prince/princess or a high rank person."
        ]
      },
      {
        "t": "item",
        "label": "4",
        "paras": [
          "{{fig:yussif}} **If Yussif is found in h4**, it talks about funerals in town, a fight in your house, do the sadaka of a black hen to avert the problem, it talks about a stranger."
        ]
      },
      {
        "t": "item",
        "label": "5",
        "paras": [
          "{{fig:yussif}} **If yussif is found in h5**, it talks about pregnancy or childbirth problem, abortion or miscarriage, do the sadaka of a red goat in shaa Allah the problem will be solved, it talks about the lost of a material/cloth for a long time."
        ]
      },
      {
        "t": "item",
        "label": "6",
        "paras": [
          "{{fig:yussif}} **If yussif is found in h6**, it talks about a sick person that might not make it, lost of something you will see again, business that's not doing well, moving or parking from place to another, a bad relationship that will not help you, a stranger that will visit you in the evening."
        ]
      },
      {
        "t": "item",
        "label": "7",
        "paras": [
          "{{fig:yussif}} **If yussif is found in h7**, it talks about a relationship that will not lead to marriage, it's not good at all, a gift that someone will bring to you, it's not good please, don't take it and give them out to someone else."
        ]
      },
      {
        "t": "item",
        "label": "8",
        "paras": [
          "{{fig:yussif}} **If yussif is found in h8**, it talks about a funeral of a King/Queen, wealthy person or a scholar or well known person in a community."
        ]
      },
      {
        "t": "item",
        "label": "9",
        "paras": [
          "{{fig:yussif}} **If yussif is found in h9**, it talks about traveling that's good but you will be sick a little on the way, you may see blood or you will bleed on the way but in shaa Allah you be okay."
        ]
      },
      {
        "t": "item",
        "label": "10",
        "paras": [
          "{{fig:yussif}} **If yussif is found in h10**, it talks about searching for a job/work, chieftaincy title, promotion or traveling abroad, it talks about a funeral of a chief or an elderly person in the house or community."
        ]
      },
      {
        "t": "item",
        "label": "11",
        "paras": [
          "{{fig:yussif}} **If yussif is found in h11**, it talks about a lot expectations, but not all will be met, it talks about a gift of a car, motorbike, or any other machine that someone will give you soon."
        ]
      },
      {
        "t": "item",
        "label": "12",
        "paras": [
          "{{fig:yussif}} **If yussif is found in h12**, it talks about female enmity in your family, lost of something you may not get it again, it talks about long life of the person."
        ]
      },
      {
        "t": "item",
        "label": "13",
        "paras": [
          "{{fig:yussif}} **If yussif is found in h13**, it talks about a fight/quarrel or misunderstanding between couple or lovers in a relationship, funeral of a chief or a woman in your house but you have a long life."
        ]
      },
      {
        "t": "item",
        "label": "14",
        "paras": [
          "{{fig:yussif}} **If yussif is found in h14**, it talks about funeral of a well known or a respected person or elderly person, it talks about an aspiration that you can never get or become; it talks about the querent asking questions why things are not going well in his/her life."
        ]
      },
      {
        "t": "aside",
        "paras": [
          "House 15 — no entry: Yussif can never fall in house 15 (the Judge), so the author gives none."
        ]
      },
      {
        "t": "item",
        "label": "16",
        "paras": [
          "{{fig:yussif}} **If Yussif is found in h16**, it talks about asking about a group of people e.g. athletes, football games, travellers, workers in a company, congregation in a church or mosque etc. It talks about a stranger that both the geomancer and the querent will get soon."
        ]
      }
    ]
  },
  {
    "id": "house-2-adam",
    "number": 8,
    "label": "Chapter Eight",
    "title": "House (2) Adam and Its Explanation",
    "kind": "house",
    "figure": "adam",
    "house": 2,
    "manuscriptPage": 36,
    "blocks": [
      {
        "t": "item",
        "label": "1",
        "paras": [
          "{{fig:adam}} **If Adam is found in h1**, it talks about money that's on the way coming to you the querent and the geomancer soon, you get an egg and write the symbol of Adam on the 4 sides of the egg, make your intentions about the money and place the egg on the Adam on h1 in the chart, that is if you are using sand. Later you can pick it and send it to ants hole (baitul namli). In shaa Allah the money will come a lot.",
          "It also talks about someone that is coming to pay your debts he/she is owing you. It talks about a fight that will happen between you and someone, it talks about travelings that involves business or money."
        ]
      },
      {
        "t": "item",
        "label": "2",
        "paras": [
          "{{fig:adam}} **If Adam is found in h2**, it talks about money that will soon come to you both as in house one above, so you will do the same as in h1 so that the money will come faster. It talks about a relationship that involves spending a lot of money by the man, it also talks about financial instability. The querent will meet a man on his/her way home or out counting money."
        ]
      },
      {
        "t": "item",
        "label": "3",
        "paras": [
          "{{fig:adam}} **If Adam is found in h3**, it talks about good news, money, job/work that you have been searching for etc, it talks a relationship that is good but will through a lot of problems, it talks about a court or police/palace case that has been closed."
        ]
      },
      {
        "t": "item",
        "label": "4",
        "paras": [
          "{{fig:adam}} **If Adam is found in h4**, it talks about fire burning of places in town, it talks about money or properties inheritance, it talks about a stranger that will come in few days."
        ]
      },
      {
        "t": "item",
        "label": "5",
        "paras": [
          "{{fig:adam}} **If Adam is found in h5**, it talks about childbirth problem. It's always difficult to kids when it's found in h5 because fire and water does not meet each other at all. Do the sadaka of a white sheep in shaa Allah you will have kids. It talks about business trip."
        ]
      },
      {
        "t": "item",
        "label": "6",
        "paras": [
          "{{fig:adam}} **If Adam is found in h6**, it talks about headache, financial problems, it talks about a trip you should not rush to embark on, delay it at least for about a week. It talks about a sick person that might not make it."
        ]
      },
      {
        "t": "item",
        "label": "7",
        "paras": [
          "{{fig:adam}} **If Adam is found in h7**, it talks about a relationship that is good, she/he will bring peace and success in your home. There will be love between you but at the lady feels shy or proud a lot but is still good."
        ]
      },
      {
        "t": "item",
        "label": "8",
        "paras": [
          "{{fig:adam}} **If Adam is found in h8**, it talks about a very wealthy person funeral in the evening, it talks about a sick person that has spent a lot of money because of the sickness, but still will not survive, it talks about sadness and disappointment."
        ]
      },
      {
        "t": "item",
        "label": "9",
        "paras": [
          "{{fig:adam}} **If Adam is found in h9**, it talks about a business trip that you will not be able to return early, it talks about money that will soon come to you, do the sadaka of uncooked food to a needy person. You can also do the egg sadaka in h1 and h2."
        ]
      },
      {
        "t": "item",
        "label": "10",
        "paras": [
          "{{fig:adam}} **If Adam is found in h10**, it talks about a man following a lady just to marry her but mostly the lady don't show up. It talks about a lot of money that is in a particular work or company, or galamsey site."
        ]
      },
      {
        "t": "item",
        "label": "11",
        "paras": [
          "{{fig:adam}} **If Adam is found in h11**, it talks about debts, expectation of money, payment of debts, either you are owing or someone is owing you and the person is coming to pay you."
        ]
      },
      {
        "t": "item",
        "label": "12",
        "paras": [
          "{{fig:adam}} **If Adam is found in h12**, it talks about you over-coming your enemies. Do the sadaka of a red fresh meat, red money, and red cola nut (7), in shaa Allah you will over come them, it talks about a fight or disputes between you and someone. Try to avoid it."
        ]
      },
      {
        "t": "item",
        "label": "13",
        "paras": [
          "{{fig:adam}} **If Adam is found in h13**, it talks about money that's on the way coming as it is in h1, h2 and h9, do the same egg sadaka. It talks about financial difficulties, business problems. The querent supposed to be wealthy in life but due to enmity problems."
        ]
      },
      {
        "t": "item",
        "label": "14",
        "paras": [
          "{{fig:adam}} **If Adam is found in h14**, it talks about money you will soon get. Do the same egg sadaka in h1, h2, h9, and h13. it talks about the querent future, how wealthy he/she will be in future, it talks about how hard the person is working but no success to show for it."
        ]
      },
      {
        "t": "aside",
        "paras": [
          "House 15 — no entry: Adam can never fall in house 15 (the Judge), so the author gives none."
        ]
      },
      {
        "t": "item",
        "label": "16",
        "paras": [
          "{{fig:adam}} **If Adam is found in h16**, it talks about a good stranger that is on the way coming, it talks about how bright one future is, it also talks about one success in his/her old age."
        ]
      }
    ]
  },
  {
    "id": "house-3-mahadi",
    "number": 9,
    "label": "Chapter Nine",
    "title": "House (3) Mahadi and Its Explanation",
    "kind": "house",
    "figure": "mahadi",
    "house": 3,
    "manuscriptPage": 42,
    "blocks": [
      {
        "t": "item",
        "label": "1",
        "paras": [
          "{{fig:mahadi}} **If Mahadi is found in h1**, it talks about a successful life that is on the way, it talks about your wishes or prayers been answered, it talks about a stranger (mostly your relative) that want to visit you, it talks about a sickness that is very serious but he/she will be fine later, it talks about business that one planned to do, it is not a bad plan. It will be success in shaa Allah."
        ]
      },
      {
        "t": "item",
        "label": "2",
        "paras": [
          "{{fig:mahadi}} **If Mahadi is found in h2**, it talks about the querent asking about something new, it talks about money that will come to you both, it talks about a good stranger that will visit you."
        ]
      },
      {
        "t": "item",
        "label": "3",
        "paras": [
          "{{fig:mahadi}} **If mahadi is found in h3**, it talks about good news or success that is on the way, it talks about funeral that is yet to come, it talks about a new relationship, it talks about a female stranger that will visit the geomancer."
        ]
      },
      {
        "t": "item",
        "label": "4",
        "paras": [
          "{{fig:mahadi}} **If mahadi is found in h4**, it talks about long life and good health, it talks about childbirth problem, do the sadaka of a sheep."
        ]
      },
      {
        "t": "item",
        "label": "5",
        "paras": [
          "{{fig:mahadi}} **If mahadi is found in h5**, it talks about pregnancy or a lady in labour, it also talks about a child death or sickness, it talks about lost things that your may see it again after prayers."
        ]
      },
      {
        "t": "item",
        "label": "6",
        "paras": [
          "{{fig:mahadi}} **If mahadi is found in h6**, it talks about a very serious sickness going around in his/her body but he takes it as a joke. It talks about the lost a child but they will see the child from a dark lady."
        ]
      },
      {
        "t": "item",
        "label": "7",
        "paras": [
          "{{fig:mahadi}} **If mahadi is found in h7**, it talks about relationship or marriage problems, a divorce or difficult to get a stable marriage or relationship. Sometimes this is caused by jinn spirits, bad behavior, both not been compatible etc. It talks about a stranger."
        ]
      },
      {
        "t": "item",
        "label": "8",
        "paras": [
          "{{fig:mahadi}} **If mahadi is found in h8**, it talks about a lady been sick mostly is stomach pain. This sickness keeps long in her and if care is not taken she may loose her life through it, it talks about a funeral an older person or well known person, it talks about something that has been lost for a very long time."
        ]
      },
      {
        "t": "item",
        "label": "9",
        "paras": [
          "{{fig:mahadi}} **If mahadi is found in h9**, it talks about traveling within the country which you may not get what you want from the trip, but you will go and come back peacefully, it's mostly about money, business or prayer."
        ]
      },
      {
        "t": "item",
        "label": "10",
        "paras": [
          "{{fig:mahadi}} **If mahadi is found in h10**, it talks about a stranger that will bring you good news, money, it a calamity that want to befall the town, do the sadaka of a white bird or any white animal, it talks about a ladies funeral."
        ]
      },
      {
        "t": "item",
        "label": "11",
        "paras": [
          "{{fig:mahadi}} **If mahadi is found in h11**, it talks about good news, expectations, gifts like car, motor-bike, tractors, etc. it talks about a lost thing you may not see again, it talks about traveling that is very good for the querent."
        ]
      },
      {
        "t": "item",
        "label": "12",
        "paras": [
          "{{fig:mahadi}} **If mahadi is found in h12**, it talks about enmity within the family that will always be there but in shaa Allah you will over come it, you the geomancer will get a female stranger that will be talking about illness, it talks about a colored lady that's destroying the family."
        ]
      },
      {
        "t": "item",
        "label": "13",
        "paras": [
          "{{fig:mahadi}} **If mahadi is found in h13**, it talks about female stranger that is sick or will talk about sickness, it also talks about relationship or marriage, it also talks about family problems that's destroying the family."
        ]
      },
      {
        "t": "item",
        "label": "14",
        "paras": [
          "{{fig:mahadi}} **If mahadi is found in h14**, it talks about all the expectations of the querent that will be gotten in shaa Allah, it talks about relationship or marriage"
        ]
      },
      {
        "t": "aside",
        "paras": [
          "House 15 — no entry: Mahadi can never fall in house 15 (the Judge), so the author gives none."
        ]
      },
      {
        "t": "item",
        "label": "16",
        "paras": [
          "{{fig:mahadi}} **If mahadi is found in h16**, it talks about a successful ending of something, it talks about a stranger that will be coming in the evening with good news, you will have more female kids than male kids in your life."
        ]
      }
    ]
  },
  {
    "id": "house-4-iddris",
    "number": 10,
    "label": "Chapter Ten",
    "title": "House (4) Iddris and Its Explanation",
    "kind": "house",
    "figure": "iddris",
    "house": 4,
    "manuscriptPage": 48,
    "blocks": [
      {
        "t": "item",
        "label": "1",
        "paras": [
          "{{fig:iddris}} **If Iddris is found in h1**, it talks about a good stranger, that will talk about relationship or marriage, he may ask for protection against his/her enemies, it also talks about enemies."
        ]
      },
      {
        "t": "item",
        "label": "2",
        "paras": [
          "{{fig:iddris}} **If Iddris is found in h2**, it talks about money that will be coming soon to the geomancer, it talks about money problems or business but the querent will get money in future."
        ]
      },
      {
        "t": "item",
        "label": "3",
        "paras": [
          "{{fig:iddris}} **If Iddris is found in h3**, it talks about bad relationship, the partner is normally far from him/her, you will be blessed through the person but might not marry him/her."
        ]
      },
      {
        "t": "item",
        "label": "4",
        "paras": [
          "{{fig:iddris}} **If Iddris is found in h4**, it talks about long life and prosperity, it talks about a sadaka you supposed to do but you didn't do it and it's spoiling things for you in your life. It talks about inheritance or knowledge, it talks about rain."
        ]
      },
      {
        "t": "item",
        "label": "5",
        "paras": [
          "{{fig:iddris}} **If Iddris is found in h5**, it talks about jinn spirits or jinn sickness in your family or in one of your child, it could be pregnancy. It talks about rainfall or flood in town."
        ]
      },
      {
        "t": "item",
        "label": "6",
        "paras": [
          "{{fig:iddris}} **If Iddris is found in h6**, it talks about heart/chest pain or heart sicknesses, it talks about lost of something."
        ]
      },
      {
        "t": "item",
        "label": "7",
        "paras": [
          "{{fig:iddris}} **If Iddris is found in h7**, it talks about a relationship that is not good, mostly he/she always cheat, sleeping around. It talks about accident that is yet to happen, do the sadaka of water/mineral/drinks etc."
        ]
      },
      {
        "t": "item",
        "label": "8",
        "paras": [
          "{{fig:iddris}} **If Iddris is found in h8**, it talks about a relationship or marriage that's destroyed by a woman in the lady's family, it also talks about a fight or arguments that will lead to a divorce if care is not taken."
        ]
      },
      {
        "t": "item",
        "label": "9",
        "paras": [
          "{{fig:iddris}} **If Iddris is found in h9**, it talks about traveling that's delaying, it talks about a visitors that keeps on promising you but he/she is not coming, it talks about traveling on water."
        ]
      },
      {
        "t": "item",
        "label": "10",
        "paras": [
          "{{fig:iddris}} **If Iddris is found in h10**, it talks about delaying of building/construction/farming due to enmity problem, it also talks about an enmity in a work place."
        ]
      },
      {
        "t": "item",
        "label": "11",
        "paras": [
          "{{fig:iddris}} **If Iddris is found in h11**, it talks about money that's on the way but will delay a little, it talks about a relationship or marriage that involve enmity because you snatched the man/woman from someone, very dark and tall."
        ]
      },
      {
        "t": "item",
        "label": "12",
        "paras": [
          "{{fig:iddris}} **If Iddris is found in h12**, it talks about long life but your enemies will not live to see your bright future, it talks about enmity in silence but killing you within."
        ]
      },
      {
        "t": "item",
        "label": "13",
        "paras": [
          "{{fig:iddris}} **If Iddris is found in h13**, it talks about jinn spirits or spiritual marriage, it talks about gifts or good news mostly from a lady, it talks about enmity or a spell that was done on you to destroy your good destiny."
        ]
      },
      {
        "t": "item",
        "label": "14",
        "paras": [
          "{{fig:iddris}} **If Iddris is found in h14**, it talks about a relationship or gifts that the querent is asking about, it talks about inheritance that a family is fighting over that will lead to serious enmity."
        ]
      },
      {
        "t": "aside",
        "paras": [
          "House 15 — no entry: Iddris can never fall in house 15 (the Judge), so the author gives none."
        ]
      },
      {
        "t": "item",
        "label": "16",
        "paras": [
          "{{fig:iddris}} **If Iddris is found in h16**, it talks about a successful ending of something, he/she should be wearing white clothes every friday/monday, do sadaka of whites (anything white) the same day."
        ]
      }
    ]
  },
  {
    "id": "house-5-ibrahim",
    "number": 11,
    "label": "Chapter Eleven",
    "title": "House (5) Ibrahim and Its Explanation",
    "kind": "house",
    "figure": "ibrahim",
    "house": 5,
    "manuscriptPage": 53,
    "blocks": [
      {
        "t": "item",
        "label": "1",
        "paras": [
          "{{fig:ibrahim}} **If Ibrahim is found in h1**, it talks about a fight or quarrel or argument that will lead to enmity. You may get sirri (a spell or magic) sickness through it, so try to avoid it, it talks about strangers that will soon visit you, it talks about child-birth or pregnancy, it talks about a debt that he/she will refuse to pay that may lead to enmity."
        ]
      },
      {
        "t": "item",
        "label": "2",
        "paras": [
          "{{fig:ibrahim}} **If Ibrahim is found in h2**, it talks about, fraud, theft case or stealing the querent's money, it talks about financial instability. It talks about sending money to someone intentionally or unintentionally."
        ]
      },
      {
        "t": "item",
        "label": "3",
        "paras": [
          "{{fig:ibrahim}} **If Ibrahim is found in h3**, it talks about your money that will be in debt and will not be paid to you again, the money is normally owed by a relative or friend. It talk about a business that has a lot of money but you the querent is not making any profit from it, It talks about a fight in a family that will cause a lot of problems, it talks about a sick person that will not make it when it's following each other in h2 and h3 or h3 and 4."
        ]
      },
      {
        "t": "item",
        "label": "4",
        "paras": [
          "{{fig:ibrahim}} **If Ibrahim is found in h4**, it talks about financial instability or money reduction in his/her business, Do the sadaka of white shirt or white material and any amount of money you have, give it to your gender, that's the gender of the querent."
        ]
      },
      {
        "t": "item",
        "label": "5",
        "paras": [
          "{{fig:ibrahim}} **If Ibrahim is found in h5**, it talks about pregnancy, child-birth or a woman in labour, do the sadaka of a white hen, it also talks about traveling that is very good."
        ]
      },
      {
        "t": "item",
        "label": "6",
        "paras": [
          "{{fig:ibrahim}} **If Ibrahim is found in h6**, it talks about a sick person that is on the way coming to you, It talks about lost of things you will see later, it talks about debts that people are owing you but most of them will not pay you, this will lead to a fight or enmity among you and them."
        ]
      },
      {
        "t": "item",
        "label": "7",
        "paras": [
          "{{fig:ibrahim}} **If Ibrahim is found in h7**, it talks about a relationship that is not good, it brings financial instability, it talks about the querent taking someone's partner"
        ]
      },
      {
        "t": "item",
        "label": "8",
        "paras": [
          "{{fig:ibrahim}} **If Ibrahim is found in h8**, it talks about the death of his/her partner, it talks about the death of a lady in their house who has been sick for a long time, it talks about a sick child who may not survive it."
        ]
      },
      {
        "t": "item",
        "label": "9",
        "paras": [
          "{{fig:ibrahim}} **If Ibrahim is found in house 9**, it talks about someone that's planning to travel abroad but it won't work for him/her, it talks about how life is very difficult for him or her."
        ]
      },
      {
        "t": "item",
        "label": "10",
        "paras": [
          "{{fig:ibrahim}} **If Ibrahim is found in h10**, it talks about the location or workside of the person that is not good, it talks a chieftaincy title or rank in a workplace is not good for you so don't take it if it's giving to you, there is a lot of enmity in it."
        ]
      },
      {
        "t": "item",
        "label": "11",
        "paras": [
          "{{fig:ibrahim}} **If Ibrahim is found in h11**, it talks about your expectations that will delay before it comes, it also talks about a stranger that will soon visit you, it talks about a gift that could be bicycle, motor-bike, car etc."
        ]
      },
      {
        "t": "item",
        "label": "12",
        "paras": [
          "{{fig:ibrahim}} **If Ibrahim is found in h12**, it talks about enmity within your house or family, you will get enmity sickness that may start from your ribs to the rest of your body."
        ]
      },
      {
        "t": "item",
        "label": "13",
        "paras": [
          "{{fig:ibrahim}} **If Ibrahim is found in h13**, it talks about a lost in your business and financial problems in general, do the sadaka of a black goat, or black ram, then black material or black jalabia (black long dress) and any amount of money, it talks about jinn spirits or spiritual marriage in one's life."
        ]
      },
      {
        "t": "item",
        "label": "14",
        "paras": [
          "{{fig:ibrahim}} **If you found Ibrahim in h14**, it talks about a stranger that will visit soon, he/she will be wearing white dresses with good news."
        ]
      },
      {
        "t": "item",
        "label": "15",
        "paras": [
          "{{fig:ibrahim}} **If Ibrahim is found in h15**, it talks about a relationship that is not good, it brings financial problems in the relationship, it sometimes talks about pregnancy."
        ]
      },
      {
        "t": "item",
        "label": "16",
        "paras": [
          "{{fig:ibrahim}} **If Ibrahim is found in h16**, it talks about traveling that will take a long time before you embark on that journey. You will meet someone on that journey, she will be from a great family and will make you great in your life. You and the person will have children and among the children one will be great."
        ]
      }
    ]
  },
  {
    "id": "house-6-issah",
    "number": 12,
    "label": "Chapter Twelve",
    "title": "House (6) Issah and Its Explanation",
    "kind": "house",
    "figure": "issah",
    "house": 6,
    "manuscriptPage": 59,
    "blocks": [
      {
        "t": "item",
        "label": "1",
        "paras": [
          "{{fig:issah}} **If Issah is found in h1**, it talks about an enmity sickness that normally come from home, they send you to outside witches to kill you because they could not do it, it talks about you loosing somethings that you may never get them again, it talks about financial problems."
        ]
      },
      {
        "t": "item",
        "label": "2",
        "paras": [
          "{{fig:issah}} **If Issah is found in h2**, it talks about money that will be stolen or lost, it also talks about relationship problems."
        ]
      },
      {
        "t": "item",
        "label": "3",
        "paras": [
          "{{fig:issah}} **If Issah is found in h3**, it talks about a journey you want embark on but it is not good for you, it about a relationship or marriage, you are in that will not help you please."
        ]
      },
      {
        "t": "item",
        "label": "4",
        "paras": [
          "{{fig:issah}} **If Issah is found in h4**, it talks about the geomancer that should do the sadaka of a black hen and black material and in shaa Allah money will come soon after the sadaka, it talks about financial instability, it talks about a funeral."
        ]
      },
      {
        "t": "item",
        "label": "5",
        "paras": [
          "{{fig:issah}} **If Issah is found in h5**, it talks about a child been sick, it talks about stomach pain or pregnancy, it talks about traveling that involve sickness on the way, but you will be fine after the sickness."
        ]
      },
      {
        "t": "item",
        "label": "6",
        "paras": [
          "{{fig:issah}} **If Issah is found in h6**, it talks about sickness that has been in your body for a long time, it talks about a lost thing that will not be seen again."
        ]
      },
      {
        "t": "item",
        "label": "7",
        "paras": [
          "{{fig:issah}} **If Issah is found in h7**, it talks about a relationship or marriage that is not good, it also talks about a divorce, it talks about bad news like theft issues, a fight or argument."
        ]
      },
      {
        "t": "item",
        "label": "8",
        "paras": [
          "{{fig:issah}} **If Issah is found in h8**, it talks about a funeral of an elderly person, It talks about strong fight or misunderstanding that may leads to enmity in the family or town."
        ]
      },
      {
        "t": "item",
        "label": "9",
        "paras": [
          "{{fig:issah}} **If Issah is found in h9**, it talks about traveling or a journey you shouldn't embark on, you will be sick on the way or you won't get what you want from the journey, it also talks about a new funeral that is yet to come, it also talks about favour that you will get from a well known person or a leader."
        ]
      },
      {
        "t": "item",
        "label": "10",
        "paras": [
          "{{fig:issah}} **If Issah is found in h10**, it talks about sacking someone from a work place or a company, it also talks about removing someone from a high position like a king/queen, minister or president etc., it talks about problems in a workplace, enmity or difficulties in getting a job/work."
        ]
      },
      {
        "t": "item",
        "label": "11",
        "paras": [
          "{{fig:issah}} **If Issah is found in h11**, it talks about jinni spirits in your house or in your life, this normally prevent one from getting a stable relationship or marriage, it talks about financial problems, do the sadaka of a black goat, black house-bird, black material and black container (anyone)."
        ]
      },
      {
        "t": "item",
        "label": "12",
        "paras": [
          "{{fig:issah}} **If Issah is found in h12**, it talks about a lot of secrets enemies in your life that are attacking in secret but you don't know."
        ]
      },
      {
        "t": "item",
        "label": "13",
        "paras": [
          "{{fig:issah}} **If Issah is found in h13**, it talks about stomach pain or ulcer, it talks about lost of something that will take a long time before you may see it, do the sadaka of a white goat,"
        ]
      },
      {
        "t": "item",
        "label": "14",
        "paras": [
          "{{fig:issah}} **If Issah is found in h14**, it about an enmity sickness that has been in your body for a very longtime, it also talks about a love relationship, do the sadaka of a red ram any amount of money you have, send them outside your town to a different town."
        ]
      },
      {
        "t": "item",
        "label": "15",
        "paras": [
          "{{fig:issah}} **If Issah is found in h15**, it talks about stomach pain (ulcer) or abdominal pain, it also talks about a female stranger that will come to you with sickness."
        ]
      },
      {
        "t": "item",
        "label": "16",
        "paras": [
          "{{fig:issah}} **If Issah is found in h16**, it talks about traveling to a very far place and may not return early, but you will go and come in peace, it also talks about money that you will get on in it."
        ]
      }
    ]
  },
  {
    "id": "house-7-umar",
    "number": 13,
    "label": "Chapter Thirteen",
    "title": "House (7) Umar and Its Explanation",
    "kind": "house",
    "figure": "umar",
    "house": 7,
    "manuscriptPage": 65,
    "blocks": [
      {
        "t": "item",
        "label": "1",
        "paras": [
          "{{fig:umar}} **If Umar is found in h1**, it talks about female enmity that has been blocking your success, it talks about a relationship that is not good for you, the person is fair in complexion, it talks about a fight in town that will cause a lot of damages including taking someone's life. do the sadaka of a red goat and a new cutlass."
        ]
      },
      {
        "t": "item",
        "label": "2",
        "paras": [
          "{{fig:umar}} **If Umar is found in h2**, it talks about financial problems due to enmity in the family, do the sadaka of a red goat that involves recitations from the Kur'an."
        ]
      },
      {
        "t": "item",
        "label": "3",
        "paras": [
          "{{fig:umar}} **If Umar is found in h3**, it talks about a calamity that will befall you or the whole community that will bring a lot of damages to the town, get a red ram or red cow and do kur'an recitations, do not take the meat of the animal, it also talks about a colored person you will meat in life, he/she will bring you success in shaa Allah."
        ]
      },
      {
        "t": "item",
        "label": "4",
        "paras": [
          "{{fig:umar}} **If Umar is found in h4**, it talks about a stranger very fair in color, he/she is not a good stranger, do the sadaka of a black goat, do some Yaa-sin recitations before sharing the meat of the animal to outsiders, please don't take the meat."
        ]
      },
      {
        "t": "item",
        "label": "5",
        "paras": [
          "{{fig:umar}} **If you found Umar in h5**, it talks about a serious sickness that is coming to cause you a lot of money, it will keep long on you but you will survive it. do the sadaka of a red hen and uncooked food to the needy, it talks about child-birth problems."
        ]
      },
      {
        "t": "item",
        "label": "6",
        "paras": [
          "{{fig:umar}} **If Umar is found in h6**, it talks about a lady very sick and may not survive the sickness, it also talks about theft cases, it will be very difficult to get the stolen items again."
        ]
      },
      {
        "t": "item",
        "label": "7",
        "paras": [
          "{{fig:umar}} **If Umar is found in h7**, it talks about love relationship or marriage problems, it talks about a colored lady in her period (menstruation), the period will be disturbing her a lot."
        ]
      },
      {
        "t": "item",
        "label": "8",
        "paras": [
          "{{fig:umar}} **If Umar is found in h8**, it talks about the announcement of a new funeral to you from your own house mostly, it talks about a fight between you and someone, it is not good at all, try to avoid it, do the sadaka of red shirt/long dress."
        ]
      },
      {
        "t": "item",
        "label": "9",
        "paras": [
          "{{fig:umar}} **If Umar is found in h9**, it talks about traveling that is not good for you, you will not get what you want in the travelings, it also talks about an accident and blood flow in the journey."
        ]
      },
      {
        "t": "item",
        "label": "10",
        "paras": [
          "{{fig:umar}} **If Umar is found in h10**, it talks about a funeral of a king/chief, or queen or prince, it talks about chieftaincy title, rank or big position in a workplace that is not good for you, it talks about problems in a workplace."
        ]
      },
      {
        "t": "item",
        "label": "11",
        "paras": [
          "{{fig:umar}} **If Umar is found in h11**, it talks about relationship or marriage problems, it talk about female or colored woman that normally destroy the relationship or the marriage out of \"they say they say\", do the sadaka of a red goat, use it for yasin recitation and share the meat as soon as possible."
        ]
      },
      {
        "t": "item",
        "label": "12",
        "paras": [
          "{{fig:umar}} **If Umar is found in h12**, it talks about female enmity, in your life that has been destroying what you have been trying to build, it also talks about machines like car, motor-bike, tractors etc. that supposed to be given to you by someone."
        ]
      },
      {
        "t": "item",
        "label": "13",
        "paras": [
          "{{fig:umar}} **If Umar is found in h13**, it talks about a relationship that is not good, there will be a divorce in future if you marry him/her, you may have a child with him/her but the marriage will not work."
        ]
      },
      {
        "t": "item",
        "label": "14",
        "paras": [
          "{{fig:umar}} **If Umar is found in h14**, it talks about a relationship or marriage problems, it talks about the long life of the querent, it talks about a gift that you may get."
        ]
      },
      {
        "t": "aside",
        "paras": [
          "House 15 — no entry: Umar can never fall in house 15 (the Judge), so the author gives none."
        ]
      },
      {
        "t": "item",
        "label": "16",
        "paras": [
          "{{fig:umar}} **If Umar is found in h16**, it talks about a funeral of a lady, it talks about, an animal meat that someone will give you as sadaka, don't eat it if it is a stranger"
        ]
      }
    ]
  },
  {
    "id": "house-8-ayuba",
    "number": 14,
    "label": "Chapter Fourteen",
    "title": "House (8) Ayubba and Its Explanation",
    "kind": "house",
    "figure": "ayuba",
    "house": 8,
    "manuscriptPage": 71,
    "blocks": [
      {
        "t": "item",
        "label": "1",
        "paras": [
          "{{fig:ayuba}} **If Ayubba is found in h1**, it talks about an enmity or enmity sickness that will take a long time cure, it also talks about fear, sadness or how dark something is or someone's heart is."
        ]
      },
      {
        "t": "item",
        "label": "2",
        "paras": [
          "{{fig:ayuba}} **If Ayubba is found in h2**, it talks about financial problem, it also talks about business or work problems, it talks about the lost of money or something that you may see it again, do the sadaka of a metal (black) and a basin (black)."
        ]
      },
      {
        "t": "item",
        "label": "3",
        "paras": [
          "{{fig:ayuba}} **If Ayubba is found in h3**, it talks about a lady that's been sick for sometime but will get well, it talks about the movement of the querent from one place to another which will not help him/her, she/he should stay and fight the problem, it also talks about a new funeral."
        ]
      },
      {
        "t": "item",
        "label": "4",
        "paras": [
          "{{fig:ayuba}} **If Ayubba is found in h4**, it talks about a journey you want to embark on which is not good at all, he/she should wait for about a month before going, it also talks about a fight or case between you and someone, do the sadaka of 4 black metals."
        ]
      },
      {
        "t": "item",
        "label": "5",
        "paras": [
          "{{fig:ayuba}} **If Ayubba is found in h5**, it talks about child-birth problem, miscarriage or death of kids, it also talks about a lady in labour trying to put to bed, it also talks about manhood problem, that's he will have weak, dead or dying manhood, sometimes too it doesn't happen early."
        ]
      },
      {
        "t": "item",
        "label": "6",
        "paras": [
          "{{fig:ayuba}} **If Ayubba is found in h6**, it talks about jinni or spiritual marriage. it talks about sickness from the abdomen to the knees, it talks about sadness and worries, It also talks about lost of something."
        ]
      },
      {
        "t": "item",
        "label": "7",
        "paras": [
          "{{fig:ayuba}} **If Ayubber is found in h7**, it talks about a love relationship that is not good, there will be a divorce in future or the person he/she is going to marry has no longer life, it talks about funeral of a lady."
        ]
      },
      {
        "t": "item",
        "label": "8",
        "paras": [
          "{{fig:ayuba}} **If Ayubba is found in h8**, it talks about sadness and heart breaks, it talks about the death of a king/queen, mualim or well known person, it talks about a lot funerals yet to come."
        ]
      },
      {
        "t": "item",
        "label": "9",
        "paras": [
          "{{fig:ayuba}} **If Ayubba is found in h9**, it talks about a trip that is not good to embark, leave it for about a week before you travel, it talks about lost of lives, properties, etc."
        ]
      },
      {
        "t": "item",
        "label": "10",
        "paras": [
          "{{fig:ayuba}} **If Ayubba is found in h10**, it talks about a calamity that will befall the town, or your house or workplace, it talks about the lost something or problems in a workplace."
        ]
      },
      {
        "t": "item",
        "label": "11",
        "paras": [
          "{{fig:ayuba}} **If Ayubba is found in h11**, it talks about strong blockage or spell on you and anything you do does not prosper, it talks about your expectations that will not come to pass."
        ]
      },
      {
        "t": "item",
        "label": "12",
        "paras": [
          "{{fig:ayuba}} **If Ayubba is found in h12**, it talks about strong enmity in your family or house and it will be very difficult or will take a longtime to solve it, it talks about a stranger that will visit you with bad intentions."
        ]
      },
      {
        "t": "item",
        "label": "13",
        "paras": [
          "{{fig:ayuba}} **If Ayubba is found in h13**, it talks about enmity that you will get through a man/woman you have married or you want to marry, he/she is mostly dark in color, it also talks about cheating or marrying more than one,"
        ]
      },
      {
        "t": "item",
        "label": "14",
        "paras": [
          "{{fig:ayuba}} **If Ayubba is found in h14**, it talks about double dating or marrying more than one person, it talks about funerals and sickness,"
        ]
      },
      {
        "t": "aside",
        "paras": [
          "House 15 — no entry: Ayubba can never fall in house 15 (the Judge), so the author gives none."
        ]
      },
      {
        "t": "item",
        "label": "16",
        "paras": [
          "{{fig:ayuba}} **If Ayubba is found in h16**, it talks about the funeral of a well-known person in town, it talks about the ending part of something that's not good at all, it also talks about a lot of funerals in town, it talks about the future of someone that is not or will not be good and therefore needs a lot of prayers."
        ]
      }
    ]
  },
  {
    "id": "house-9-kalla-allahu",
    "number": 15,
    "label": "Chapter Fifteen",
    "title": "House (9) Kallah Allahu and Its Explanation",
    "kind": "house",
    "figure": "kalla-allahu",
    "house": 9,
    "manuscriptPage": 77,
    "blocks": [
      {
        "t": "item",
        "label": "1",
        "paras": [
          "{{fig:kalla-allahu}} **If Kallah Allah is found in h1**, it talks about traveling that will surely come or happen, it is a good journey and you will go and return safely."
        ]
      },
      {
        "t": "item",
        "label": "2",
        "paras": [
          "{{fig:kalla-allahu}} **If it is found in h2**, it talks about sending money to someone or financial instability, it talks about debts that is on you."
        ]
      },
      {
        "t": "item",
        "label": "3",
        "paras": [
          "{{fig:kalla-allahu}} **If it is found in h3**, It talks about traveling that is yet to come, it talks about a relative that will visit you or you want to visit a family member, it talks about funerals and bad news."
        ]
      },
      {
        "t": "item",
        "label": "4",
        "paras": [
          "{{fig:kalla-allahu}} **If it is found in h4**, it talks about rain that will soon fall rain or it has already rain, it talks about court case or fight between you and someone. It also talks about inheritance and properties."
        ]
      },
      {
        "t": "item",
        "label": "5",
        "paras": [
          "{{fig:kalla-allahu}} **If it is found in h5**, it talks about childbirth problems, it is fire star so it is difficult to have kids when it's found in h5 as Ibrahim is water star, remember that water and fire don't meet each other, it also talks about something that's lost and cannot be found."
        ]
      },
      {
        "t": "item",
        "label": "6",
        "paras": [
          "{{fig:kalla-allahu}} **If it is found in h6**, it talks about 2 or more people been sick, it talks about enmity from far not closer to you."
        ]
      },
      {
        "t": "item",
        "label": "7",
        "paras": [
          "{{fig:kalla-allahu}} **If it is found in h7**, it talks about love relationship, it is mostly distance relationship but it is good for marriage, There will be love, peace and success in the marriage."
        ]
      },
      {
        "t": "item",
        "label": "8",
        "paras": [
          "{{fig:kalla-allahu}} **If it is found in h8**, it talks about a funeral or death of someone far away from you, it also talks about lost of something like machines, metals, cars, motor-bikes, etc."
        ]
      },
      {
        "t": "item",
        "label": "9",
        "paras": [
          "{{fig:kalla-allahu}} **If it is found in h9**, it talks about traveling that is very good or business trip, you will go and return successfully, it also talks about a long journey or you will stay for a longtime in the journey."
        ]
      },
      {
        "t": "item",
        "label": "10",
        "paras": [
          "{{fig:kalla-allahu}} **If it is found in h10**, it talks about traveling in search of a better job or traveling abroad, it also talks about the removal of a king/queen, chief or someone in a high rank or position in a workplace, it also talks about the traveling of a king or someone in a high position like the president, minister, M.P., a scholar etc."
        ]
      },
      {
        "t": "item",
        "label": "11",
        "paras": [
          "{{fig:kalla-allahu}} **If it is found in h11**, it talks about traveling that one is expecting already, it talks hypocrites around you that has been causing problems for you for a very long time, it talks about moving or parking out of a place to a new place."
        ]
      },
      {
        "t": "item",
        "label": "12",
        "paras": [
          "{{fig:kalla-allahu}} **If it is found in h12**, it talks about an enmity that is met closer to you but can harm or destroy you, it talks about traveling that is not good because you may meet your enemies on your way (armed rubbers, killers, kidnappers etc.)"
        ]
      },
      {
        "t": "item",
        "label": "13",
        "paras": [
          "{{fig:kalla-allahu}} **If it is found in h13**, it talks about traveling that will soon come, it talks about one moving from one place to another, it also talks about pregnancy or child-birth sometimes."
        ]
      },
      {
        "t": "item",
        "label": "14",
        "paras": [
          "{{fig:kalla-allahu}} **If it is found in h14**, it talks about traveling that is certain, very good and safe, it mostly talks about what h1 and h13 talks about."
        ]
      },
      {
        "t": "item",
        "label": "15",
        "paras": [
          "{{fig:kalla-allahu}} **If it is found in h15**, it talks about distance relationship, it also talks about pregnancy or child birth. The relationship is not normally good for the querent."
        ]
      },
      {
        "t": "item",
        "label": "16",
        "paras": [
          "{{fig:kalla-allahu}} **If it is found in h16**, it talks about traveling that be delayed for a long time but it is a good trip, it also talks about the traveling of a group of people."
        ]
      }
    ]
  },
  {
    "id": "house-10-sulemana",
    "number": 16,
    "label": "Chapter Sixteen",
    "title": "House (10) Sulemana and Its Explanation",
    "kind": "house",
    "figure": "sulemana",
    "house": 10,
    "manuscriptPage": 83,
    "blocks": [
      {
        "t": "item",
        "label": "1",
        "paras": [
          "{{fig:sulemana}} **If it is found in h1**, it talks about chieftaincy titles, a rank or high position that will be giving to the querent or he/she is the one interested in getting it, it talks about double-dating in a relationship or one want to marry more than one partners, it talks about a lady who want to make a choice from many men on whom to marry."
        ]
      },
      {
        "t": "item",
        "label": "2",
        "paras": [
          "{{fig:sulemana}} **If it is found in h2**, it talks about money that suppose to come to you but it didn't due to blockage from enmity, it talks about cheating in a relationship or the man want to have another wife."
        ]
      },
      {
        "t": "item",
        "label": "3",
        "paras": [
          "{{fig:sulemana}} **If it is found in h3**, it talks about a relationship that is not good at all, it also talks about double-dating, it also talks about manhood sickness, either it is dead, or weak in action, it also talks about enmity from friends husband/wife."
        ]
      },
      {
        "t": "item",
        "label": "4",
        "paras": [
          "{{fig:sulemana}} **If it is found in h4**, it talks about long life but full of problems, it talks about financial instability caused by family member in your father side, a man dark in color, not fat nor tall, cast a spell on you the querent and bury it in the charm somewhere no one could see it. Some say that it's buried on an old grave, some say it's boiler that it is buried on. Do the sadaka of a black goat, black material, and black metal."
        ]
      },
      {
        "t": "item",
        "label": "5",
        "paras": [
          "{{fig:sulemana}} **If it is found in h5**, it talks about pregnancy or child-birth problems caused by the man, mostly his sperm is normally poor and cannot make babies but the problem can be solved and they can make babies later."
        ]
      },
      {
        "t": "item",
        "label": "6",
        "paras": [
          "{{fig:sulemana}} **If it is found in h6**, it talks about a sickness or death of an animal, it talks about 2 ladies that will visit you, they will talk about marriage or relationship problems, it also talks about theft cases, it talks about cheating in a relationship or marriage,"
        ]
      },
      {
        "t": "item",
        "label": "7",
        "paras": [
          "{{fig:sulemana}} **If it is found in h7**, it talks about a relationship that is not good, there will a divorce in future, they may have kids together but they can be together."
        ]
      },
      {
        "t": "item",
        "label": "8",
        "paras": [
          "{{fig:sulemana}} **If it is found in h8**, it talks about the death of an elderly person or well known person in town, it talks about fear and sadness."
        ]
      },
      {
        "t": "item",
        "label": "9",
        "paras": [
          "{{fig:sulemana}} **If it is found in h9**, it talks about traveling that is not good, it talks about a calamity, armed rubbing care that you will meet on your way, it talks about lost of profit in business in your trip."
        ]
      },
      {
        "t": "item",
        "label": "10",
        "paras": [
          "{{fig:sulemana}} **If it is found in h10**, it talks about money that will soon come to you after you have worked for it, it also talks about farming in general, it talks about job or work searching, it also talks about traveling because of money."
        ]
      },
      {
        "t": "item",
        "label": "11",
        "paras": [
          "{{fig:sulemana}} **If it is found in h11**, it talks about traveling or moving out of town or place because of the problems one is going through, it talks about expectations that will come but not as soon as one expectit it or want it."
        ]
      },
      {
        "t": "item",
        "label": "12",
        "paras": [
          "{{fig:sulemana}} **If it is found in h12**, it talks about strong enmity within or around you, there is a spell on you that is pulling you backward in life, it is a blockage between you and your success and if it is not broken it will be difficult for you to make it in life. Do the sadaka of 7 different cereal food stuffs and a black goat."
        ]
      },
      {
        "t": "item",
        "label": "13",
        "paras": [
          "{{fig:sulemana}} **If it is found in h13**, it talks about chieftaincy titles, high rank or position in a company, it also talks about leadership in a family or workplace, it also talks about an offer from a chief or high rank person."
        ]
      },
      {
        "t": "item",
        "label": "14",
        "paras": [
          "{{fig:sulemana}} **If it is found in h14**, it talks about strong ankard (spell) or blockage in one's life, it talks about work or relationship, it also talks about court case over inheritance or properties, it also talks about chieftaincy disputes, work interview or money."
        ]
      },
      {
        "t": "item",
        "label": "15",
        "paras": [
          "{{fig:sulemana}} **If it is found in h15**, it talks about pregnancy or child-birth, it talks about how to get money to solve certain problems, he/she will get money to solve the problems but it takes a lot of time. This normally get him/her thinking a lot."
        ]
      },
      {
        "t": "item",
        "label": "16",
        "paras": [
          "{{fig:sulemana}} **If it is found in h16**, it talks about how great someone is or in future he/she will be great, it talks about a group of people that went to travel, it talks about chieftaincy titles that many people will be fighting for that will bring a lot enmity in the family or town,"
        ]
      }
    ]
  },
  {
    "id": "house-11-ali",
    "number": 17,
    "label": "Chapter Seventeen",
    "title": "House (11) Ali and Its Explanation",
    "kind": "house",
    "figure": "ali",
    "house": 11,
    "manuscriptPage": 90,
    "blocks": [
      {
        "t": "item",
        "label": "1",
        "paras": [
          "{{fig:ali}} **If it is found in h1**, it talks about relationship or marriage problems. It talks about the returning of one's wife/husband, girlfriend or boyfriend. It talks about money or job that is coming back to you after loosing them,"
        ]
      },
      {
        "t": "item",
        "label": "2",
        "paras": [
          "{{fig:ali}} **If it is found in h2**, it talks about the enmity in your life because of your money or success, it talks about expectations about money or work, it talks about a good stranger that will visit you."
        ]
      },
      {
        "t": "item",
        "label": "3",
        "paras": [
          "{{fig:ali}} **If it is found in h3**, it talks about traveling to mecca (hajj) in your life. That is you will be visiting the holy Kaaba one day, it talks about money that you are expecting but it won't come early, it talks about a visitor that is on the way coming to you."
        ]
      },
      {
        "t": "item",
        "label": "4",
        "paras": [
          "{{fig:ali}} **If it is found in h4**, it talks about the querent meeting someone on his/her way out from the house that give him/her bad news like funeral, accident, miscarriage etc, it also talks about a relationship that is not good for the querent, they may have kids but they can not live together as husband and wife."
        ]
      },
      {
        "t": "item",
        "label": "5",
        "paras": [
          "{{fig:ali}} **If it is found in h5**, it talks about the expectations of a baby or pregnancy which don't normally happen or it does but it takes a very long time. This is not sickness or the lady's fault but it's natural. Some say that it's because Ali is an air star and Ibrahim is water star they don't meet each other."
        ]
      },
      {
        "t": "item",
        "label": "6",
        "paras": [
          "{{fig:ali}} **If it is found in h6**, it talks about sickness from bad wind or jinni spirit/sickness. It also talks about theft case."
        ]
      },
      {
        "t": "item",
        "label": "7",
        "paras": [
          "{{fig:ali}} **If it is found in h7**, it talks about a relationship that is not mostly good. The man loves the lady more most of the time. The lady don't have time for him while the man will spend time and money on her."
        ]
      },
      {
        "t": "item",
        "label": "8",
        "paras": [
          "{{fig:ali}} **If it is found in h8**, it talks about fear and panic, it talks about a sick person that may not survive, it also talks about a funeral of a young man (lady) that is not sick."
        ]
      },
      {
        "t": "item",
        "label": "9",
        "paras": [
          "{{fig:ali}} **If it is found in h9**, it talks about a visitor that is on the way coming. It also talks about traveling that is not bad but what you want will either delay, or you won't get it all from the trip but it is a safe trip."
        ]
      },
      {
        "t": "item",
        "label": "10",
        "paras": [
          "{{fig:ali}} **If it is found in h10**, it talks about an expectation of chieftaincy title, work/job or a particular rank in a workplace which one may not get it. It talks about a fight that someone is planning against you the querent, it is not a good fight at all, try to avoid it."
        ]
      },
      {
        "t": "item",
        "label": "11",
        "paras": [
          "{{fig:ali}} **If it is found in h11**, it talks about a relationship that is good but difficult for them to be together, it normally takes a longtime before they can be together. It also talks about one's expectations that will surely come to pass."
        ]
      },
      {
        "t": "item",
        "label": "12",
        "paras": [
          "{{fig:ali}} **If it is found in h12**, it talks about an enmity that you are aware of already, it is normally a man that is trying to harm you but it will go back to the person in shaa Allahu. It also talks about the lost of something within the room or house that you may see it again."
        ]
      },
      {
        "t": "item",
        "label": "13",
        "paras": [
          "{{fig:ali}} **If it is found in h13**, it talks about a stranger that will visit you wearing white dress. It also talks about someone that will come to you the geomancer and complain about relationship or marriages problems."
        ]
      },
      {
        "t": "item",
        "label": "14",
        "paras": [
          "{{fig:ali}} **If it is found in h14**, it talks about relationship or marriage problems, it is a good relationship both will go through a lot before they will be able to stay together."
        ]
      },
      {
        "t": "item",
        "label": "15",
        "paras": [
          "{{fig:ali}} **If it is found in h15**, it talks about a relationship that is not good, the lady mostly don't love the man. It also makes things very difficult for the man financially. The lady mostly leave the man."
        ]
      },
      {
        "t": "item",
        "label": "16",
        "paras": [
          "{{fig:ali}} **If it is found in h16**, it talks about people that will be visiting you soon, most of them will wear white dress. It also talks about the querent putting his/her expectations on many people which will not help him/her. It talks about promise and fail in his/her life. Do the sadaka of a sheep in shaa Allahu your problems will be solved."
        ]
      }
    ]
  },
  {
    "id": "house-12-nuhu",
    "number": 18,
    "label": "Chapter Eighteen",
    "title": "House (12) Nuhu and Its Explanation",
    "kind": "house",
    "figure": "nuhu",
    "house": 12,
    "manuscriptPage": 97,
    "blocks": [
      {
        "t": "item",
        "label": "1",
        "paras": [
          "{{fig:nuhu}} **If it is found in h1**, it talks about female enmity that is not good at all but you will over her if you are prayerful. It is normally from your family. Do the sadaka of a red goat or red sheep. It also talks about a relationship that is not good for you, it also talks about a sickness that will start from the head to whole body."
        ]
      },
      {
        "t": "item",
        "label": "2",
        "paras": [
          "{{fig:nuhu}} **If it is found in h2**, it talks about money that will soon come to you in shaa Allahu. It also talks about one having a lot of enemies because his/her money. Do the sadaka of a red cock and red money."
        ]
      },
      {
        "t": "item",
        "label": "3",
        "paras": [
          "{{fig:nuhu}} **If it is found in h3**, it talks about an enmity that is yet to come, it talks about a colored lady that will come to you soon and complain about money or relationship. This could be a phone call or a text message."
        ]
      },
      {
        "t": "item",
        "label": "4",
        "paras": [
          "{{fig:nuhu}} **If it is found in h4**, it talks about enmity caused by inheritance or properties. It also talks about the death of the querent mother."
        ]
      },
      {
        "t": "item",
        "label": "5",
        "paras": [
          "{{fig:nuhu}} **If it is found in h5**, it talks about a lot children a mother will give birth to. The female kids will be more than the male kids in most cases. This normally bring jealousy in the extended family."
        ]
      },
      {
        "t": "item",
        "label": "6",
        "paras": [
          "{{fig:nuhu}} **If it is found in h6**, it talks about an enmity sickness that is very serious and may claim the life of the person. It also talks about a funeral of elder in the community. It also talks about something that got missing that will be found again."
        ]
      },
      {
        "t": "item",
        "label": "7",
        "paras": [
          "{{fig:nuhu}} **If it is found in h7**, it talks about a relationship that is very good. There is always love, care and submission in both sides, there's a colored lady that normally try to spoil the but with prayers she will be overcomed."
        ]
      },
      {
        "t": "item",
        "label": "8",
        "paras": [
          "{{fig:nuhu}} **If it is found in h8**, it talks about the death animal, bird, fowls etc, it also talks about the sick person in your family who has been sick for many years and people normally think he/she is dead, the person will not die in shaa Allahu."
        ]
      },
      {
        "t": "item",
        "label": "9",
        "paras": [
          "{{fig:nuhu}} **If it is found in h9**, it talks about traveling that is very good. It talks about armed rubbers/thieves on the but it won't happen to you. It happens mostly before you or after you have passed the place where it will happen. Some say that you should not travel until 7 or 40 days."
        ]
      },
      {
        "t": "item",
        "label": "10",
        "paras": [
          "{{fig:nuhu}} **If it is found in h10**, it talks about leadership or chieftaincy titles. You may get it but it might not benefit it or enjoy it. There will be enmity all over you that might destroy you."
        ]
      },
      {
        "t": "item",
        "label": "11",
        "paras": [
          "{{fig:nuhu}} **If it is found in h11**, it talks love relationship that is good but it is mostly destroyed by a colored lady in the querent family. She disagreed with anything about the relationship. It is mostly from the lady's family."
        ]
      },
      {
        "t": "item",
        "label": "12",
        "paras": [
          "{{fig:nuhu}} **If it is found in h12**, it talks about an enmity that can not harm you, you will always over-come it. It also talks about hatred and jealousy because your success."
        ]
      },
      {
        "t": "item",
        "label": "13",
        "paras": [
          "{{fig:nuhu}} **If it is found in h13**, it talks about urinating problem, manhood sickness or womanhood been swallowed. It also talks about how rich and wealthy one will be in future. It also talks about fear of enmity in your family that people talks about."
        ]
      },
      {
        "t": "item",
        "label": "14",
        "paras": [
          "{{fig:nuhu}} **If it is found in h14**, it talks about ancestral or family enmity, the enmity has been there for centuries which affect every generation in the family. It also talks about a good gift that will be giving to you soon."
        ]
      },
      {
        "t": "item",
        "label": "15",
        "paras": [
          "{{fig:nuhu}} **If it is found in h15**, it talks about a female stranger that will visit you soon. It also talks about love relationship between lovers. It also talks about scaling of 2 things or weighing of an enmity in your life."
        ]
      },
      {
        "t": "item",
        "label": "16",
        "paras": [
          "{{fig:nuhu}} **If it is found in h16**, it talks about a spell from a colored lady that will be casted on you the querent soon or in future. Do the sadaka of a red goat and any amount of money."
        ]
      }
    ]
  },
  {
    "id": "house-13-hassan-hussein",
    "number": 19,
    "label": "Chapter Nineteen",
    "title": "House (13) Hassan & Hussein and Its Explanation",
    "kind": "house",
    "figure": "hassan-hussein",
    "house": 13,
    "manuscriptPage": 103,
    "blocks": [
      {
        "t": "item",
        "label": "1",
        "paras": [
          "{{fig:hassan-hussein}} **If it is found in h1**, it talks about hardship the querent is going through in life, it talks about short lifespan of the person so he/she needs a lot of prayers, it talks about a spell or charm that has been holding one's success, anything he/she does don't work at all. Do the sadaka of your foot sand, pepper and an egg, do it to the sea or any big water body around you. After that get a spiritual bath."
        ]
      },
      {
        "t": "item",
        "label": "2",
        "paras": [
          "{{fig:hassan-hussein}} **If it is found in h2**, it talks about financial instability or business not going well, it talks about a sickness that is coming to spoil things for you, make you very poor and weak. It also talks about fraud or people that is planning to scam you."
        ]
      },
      {
        "t": "item",
        "label": "3",
        "paras": [
          "{{fig:hassan-hussein}} **If it is found in h3**, it talks about dreams that you don't understand or scaring dreams that you don't understand or can not explain them. It talks about a calamity that is coming to your family. Do the general family prayers."
        ]
      },
      {
        "t": "item",
        "label": "4",
        "paras": [
          "{{fig:hassan-hussein}} **If it is found in h4**, it talks about a rain that might not rain after threatening to rain. It also talks about denial of inheritance/properties."
        ]
      },
      {
        "t": "item",
        "label": "5",
        "paras": [
          "{{fig:hassan-hussein}} **If it is found in h5**, it talks about pregnancy problems, she suffers stomach pain, vomiting, lost of appetite for food, it also talks about difficulties in labour. most of the time it leads to operation and a lot of money spending."
        ]
      },
      {
        "t": "item",
        "label": "6",
        "paras": [
          "{{fig:hassan-hussein}} **If it is found in h6**, it talks about serious sickness that will lead to admitting him/her in the hospital and given him/her drips. At times she/he don't survive. It also talks about the lost of something or theft case."
        ]
      },
      {
        "t": "item",
        "label": "7",
        "paras": [
          "{{fig:hassan-hussein}} **If it is found in h7**, it talks about relationship or marriage problems. It talks about a relationship that is not good at all, they are not compatible for marriage and can not be together. Even if they marry they will divorce in future. There is always violence from the lady side.",
          "It also talks about jinni spirit or spiritual marriage that is stopping the querent from getting married."
        ]
      },
      {
        "t": "item",
        "label": "8",
        "paras": [
          "{{fig:hassan-hussein}} **If it is found in h8**, it talks about the death of a lot of men within the year, it talks about the wife of someone that's very sick and may not survive. It also talks about calamities and hardships in they year."
        ]
      },
      {
        "t": "item",
        "label": "9",
        "paras": [
          "{{fig:hassan-hussein}} **If it is found in h9**, it talks about traveling that is not good at all, it also talks about traveling abroad that will not come to pass or it will but will take a long time. It also talks about traveling on water some people not be safe."
        ]
      },
      {
        "t": "item",
        "label": "10",
        "paras": [
          "{{fig:hassan-hussein}} **If it is found in h10**, it talk about leadership or chieftaincy title that is not good for you to accept it or go for it. It talks about stolen items that will not be brought back. It also talks about difficulties in getting a job or financial problems."
        ]
      },
      {
        "t": "item",
        "label": "11",
        "paras": [
          "{{fig:hassan-hussein}} **If it is found in h11**, it talks about miscarriage that will lead to a lot bleeding. It also talks about blockages or spells in your life that has spoilt a lot of successful things you should have had. It also talks about an expectations that will not come."
        ]
      },
      {
        "t": "item",
        "label": "12",
        "paras": [
          "{{fig:hassan-hussein}} **If it is found in h12**, it talks about serious enmity in your life. It also talks about one that has or will have a kid that will be stealing. It also talks about your workers or people you are working that are stealing or cheating you."
        ]
      },
      {
        "t": "item",
        "label": "13",
        "paras": [
          "{{fig:hassan-hussein}} **If it is found in h13**, it talks about an expectations that usually don't come early. It also talks about spiritual marriage or jinni spirits that is making it difficult for him/her to get a stable relationship or marriage."
        ]
      },
      {
        "t": "item",
        "label": "14",
        "paras": [
          "{{fig:hassan-hussein}} **If it is found in h14**, it talks about the death of a well known person or a scholar in a community. it talks about twins or the querent will give birth to twins. It also talks about a relationship that is not always good."
        ]
      },
      {
        "t": "aside",
        "paras": [
          "House 15 — no entry: Hassan & Hussein can never fall in house 15 (the Judge), so the author gives none."
        ]
      },
      {
        "t": "item",
        "label": "16",
        "paras": [
          "{{fig:hassan-hussein}} **If it is found in h16**, it talks about a man that will visit you with bad intentions or will pick a fight with you, it talks about the future of the querent that will not be good. He may die poor so he/she need serious prayers."
        ]
      }
    ]
  },
  {
    "id": "house-14-yunus",
    "number": 20,
    "label": "Chapter Twenty",
    "title": "House (14) Yunus and Its Explanation",
    "kind": "house",
    "figure": "yunus",
    "house": 14,
    "manuscriptPage": 110,
    "blocks": [
      {
        "t": "item",
        "label": "1",
        "paras": [
          "{{fig:yunus}} **If Yunus is found in h1**, it talks about financial problems in one's life. It also talks about enmity sickness caused by a lady. It also talks about the querent having constant headache. It talks about a rich stranger that will soon visit you the geomancer."
        ]
      },
      {
        "t": "item",
        "label": "2",
        "paras": [
          "{{fig:yunus}} **If it is found in h2**, it talks about you the geomancer that you will soon get money though it won't be enough to solve most of your problems, it also talks about financial instability. it also talks about debts that some one is owing you but refuse to pay."
        ]
      },
      {
        "t": "item",
        "label": "3",
        "paras": [
          "{{fig:yunus}} **If it is found in h3**, it talks about a bad relationship. Mostly it is not the querent that is always the problem. It also talks family rejection because of your financial problems."
        ]
      },
      {
        "t": "item",
        "label": "4",
        "paras": [
          "{{fig:yunus}} **If it is found in h4**, it talks about denial of properties or inheritance. It also talks about farming that will be good that year or the querent come to find out about farming."
        ]
      },
      {
        "t": "item",
        "label": "5",
        "paras": [
          "{{fig:yunus}} **If it is found in h5**, it talks about a relationship that will have many kids if they marry. The female kids is mostly more than the male kids. It also talks about a visitor that is on the way."
        ]
      },
      {
        "t": "item",
        "label": "6",
        "paras": [
          "{{fig:yunus}} **If it is found in h6**, it talks about a sickness that is very serious but he/she will survive in shaa Allahu. It also talks about abortion or miscarriage. It talks about rearing of animals that is giving the person problems of animals sickness, stealing of the animals, animals getting lost all the time etc."
        ]
      },
      {
        "t": "item",
        "label": "7",
        "paras": [
          "{{fig:yunus}} **If it is found in h7**, it talks about a relationship or marriage that is good but child-birth is always the problems that might separate them if care is not taken. The problem is normally natural from the lady."
        ]
      },
      {
        "t": "item",
        "label": "8",
        "paras": [
          "{{fig:yunus}} **If it is found in h8**, it talks about the death of an elder person mostly in the evening. It talks about sadness and worries. It also talks about the long life of the querent."
        ]
      },
      {
        "t": "item",
        "label": "9",
        "paras": [
          "{{fig:yunus}} **If it is found in h9**, it talks about travelings that is mostly about funerals. It also talks about traveling that involves business which is not good at all for the querent and the business. It also talks about one that always plan to travel but it doesn't work."
        ]
      },
      {
        "t": "item",
        "label": "10",
        "paras": [
          "{{fig:yunus}} **If it is found in h10**, it talks about chieftaincy title or a high position in a company that you want but it will be difficult to achieve it. It also talks about leadership or a position you are, that doesn't benefit you or you don't get anything from it but people normally think that you are enjoying it."
        ]
      },
      {
        "t": "item",
        "label": "11",
        "paras": [
          "{{fig:yunus}} **If it is found in h11**, it talks about money that you are expecting but it won't come, it talks about denial of any expectations that one have in mind."
        ]
      },
      {
        "t": "item",
        "label": "12",
        "paras": [
          "{{fig:yunus}} **If it is found in h12**, it talks about female enmity in your life, out of jealousy and envieness she tries to destroy you but she won't succeed in shaa Allahu."
        ]
      },
      {
        "t": "item",
        "label": "13",
        "paras": [
          "{{fig:yunus}} **If it is found in h13**, it talks about hardship and difficulties that one is going through in life. It also talks about how successful one will be in future after the hardship and problems he/she has gone through."
        ]
      },
      {
        "t": "item",
        "label": "14",
        "paras": [
          "{{fig:yunus}} **If it is found in h14**, it talks about a boring relationship that may not lead to marriage. It also talks about knowledge and wisdom that one has but may not be benefiting from them due to enmity from the family."
        ]
      },
      {
        "t": "aside",
        "paras": [
          "House 15 — no entry: Yunus can never fall in house 15 (the Judge), so the author gives none."
        ]
      },
      {
        "t": "item",
        "label": "16",
        "paras": [
          "{{fig:yunus}} **If it is found in h16**, it talks about a visitor that may come in the evening. It also talks about the changing of one's destiny from good to bad due to enmity. It also talks about rejections and denials from the family and friends."
        ]
      }
    ]
  },
  {
    "id": "house-15-usman",
    "number": 21,
    "label": "Chapter Twenty One",
    "title": "House (15) Osman and Its Explanation",
    "kind": "house",
    "figure": "usman",
    "house": 15,
    "manuscriptPage": 115,
    "blocks": [
      {
        "t": "item",
        "label": "1",
        "paras": [
          "{{fig:usman}} **If it is found in h1**, it talks about how great one is or in future how great he/she will be. It talks about how accurate a chart is. It also talks about good news."
        ]
      },
      {
        "t": "item",
        "label": "2",
        "paras": [
          "{{fig:usman}} **If it is found in h2**, it talks about money that will be coming on your way soon. it also talks about a lot gifts one will get withing the week. It also talks about how bright the future is. It also talks about a wealthy man/woman that will soon visit you."
        ]
      },
      {
        "t": "item",
        "label": "3",
        "paras": [
          "{{fig:usman}} **If it is found in h3**, it talks about how loving and caring your family is to you. It also talks about a good news you will get from a family member. It also talks about pregnancy problems. Do the sadaka of red hen and (7) red cola nuts to a pregnant lady in shaa Allahu."
        ]
      },
      {
        "t": "item",
        "label": "4",
        "paras": [
          "{{fig:usman}} **If it is found in h4**, it talks about how successful one will be through inheritance/properties.",
          "It also talks about the death of a slave, servant or your worker or someone you are working with. It also talks about child birth or pregnancy. It also talks about how one will have wisdom, knowledge or intelligence in future."
        ]
      },
      {
        "t": "item",
        "label": "5",
        "paras": [
          "{{fig:usman}} **If it is found in h5**, it talks about pregnancy or childbirth, mostly twins. It also talks about getting many kids from your partner but he/she may not live longer to see or enjoy them with you. Do the sadaka of a black sheep."
        ]
      },
      {
        "t": "item",
        "label": "6",
        "paras": [
          "{{fig:usman}} **If it is found in h6**, it talks about a sickness that keeps long on the person. He/she may not die out of the sickness but it is normally difficult to cure. It goes and comes."
        ]
      },
      {
        "t": "item",
        "label": "7",
        "paras": [
          "{{fig:usman}} **If it is found in h7**, it talks about a relationship that is very good. There is normally much love between them. It also talks about double dating. The querent sometimes have 2 or more partners and don't know the one to choose because they are all good."
        ]
      },
      {
        "t": "item",
        "label": "8",
        "paras": [
          "{{fig:usman}} **If it is found in h8**, it talks about bad news in town. It also talks about the death of a rich man/woman or well known person in town. He/she normally helped a lot of people and love him/her very much."
        ]
      },
      {
        "t": "item",
        "label": "9",
        "paras": [
          "{{fig:usman}} **If it is found in h9**, it talks about traveling abroad that supposed to happen but in most cases it doesn't. It also talks about traveling within the country that's very good. You will meet someone mostly colored in complexion, he/she will not be good for you in terms of relationship or marriage."
        ]
      },
      {
        "t": "item",
        "label": "10",
        "paras": [
          "{{fig:usman}} **If it is found in h10**, it talks about a work that you suppose to be making a lot of money from, but mostly it is the opposite. It also talks about farming that one can make money from. it talks about lost of something that will be found again."
        ]
      },
      {
        "t": "item",
        "label": "11",
        "paras": [
          "{{fig:usman}} If it is found in house h11, it talks about a stranger that will soon come with money. it also talks about your expectations that will come."
        ]
      },
      {
        "t": "item",
        "label": "12",
        "paras": [
          "{{fig:usman}} **If it is found in h12**, it talks about an enmity that is on you but in shaa Allahu you will overcome it. Do the sadaka of a sheep that has it's neck to be colored or brown, recite Kur'an or Yasin with the sheep, don't take the meat of animal."
        ]
      },
      {
        "t": "item",
        "label": "13",
        "paras": [
          "{{fig:usman}} **If it is found in h13**, it talks about an elderly person that is not recognized in the community. It talks about a well recognized person that will be visiting you soon."
        ]
      },
      {
        "t": "item",
        "label": "14",
        "paras": [
          "{{fig:usman}} **If it is found in h14**, it talks about a relationship that is very good. It also talks about the querent that will be asking about something if it will happen or not. It also talks about choosing some- thing from many. That is, to pick the best one from many. It could 2 or more ladies, football games, businesses etc."
        ]
      },
      {
        "t": "item",
        "label": "15",
        "paras": [
          "{{fig:usman}} **If it is found in h15**, it talks about scaling or weighing of 2 or more things to get the right one. It also talks about the greatness of someone (the querent). It talks about how great the querent is or will be in future. It also talks about the supplications or the prayers of the querent been answered in shaa Allahu."
        ]
      },
      {
        "t": "item",
        "label": "16",
        "paras": [
          "{{fig:usman}} **If it is found in h16**, it talks about business that one wants to do or he/she is doing it but wants to make official to the public. The business will be boring at the starting point until sometime it will rise up. It also talks about how bright one future is."
        ]
      }
    ]
  },
  {
    "id": "house-16-musah",
    "number": 22,
    "label": "Chapter Twenty Two",
    "title": "House (16) Musah and Its Explanation",
    "kind": "house",
    "figure": "musah",
    "house": 16,
    "manuscriptPage": 122,
    "blocks": [
      {
        "t": "item",
        "label": "1",
        "paras": [
          "{{fig:musah}} **If it is found in h1**, it talks about the pressure that is on the querent, it also talks about the financial problems one is going through. it also talks about the family burden one's carrying."
        ]
      },
      {
        "t": "item",
        "label": "2",
        "paras": [
          "{{fig:musah}} **If it is found in h2**, it talks about a lot of money that the querent will get but unless he/she does the sadaka of white hen, white material, white rice, cow milk and local salt (one cup)."
        ]
      },
      {
        "t": "item",
        "label": "3",
        "paras": [
          "{{fig:musah}} **If it is found in h3**, it talks about a relationship that may not lead to marriage but they may have a child together.",
          "The relationship is not good for you the querent. It talks about enmity from family and friends because of your success."
        ]
      },
      {
        "t": "item",
        "label": "4",
        "paras": [
          "{{fig:musah}} **If it is found in h4**, it talks about a lot of people that will be gathering in your house or you will be found in a midst of many people. Some of the people will try to harm you, be careful when you found yourself in that situation."
        ]
      },
      {
        "t": "item",
        "label": "5",
        "paras": [
          "{{fig:musah}} **If it is found in h5**, it talks about less number of children one will make in his/her life. It talks about a long time relationship, with or more mostly without kids. The partners stars don't mostly match each other."
        ]
      },
      {
        "t": "note",
        "paras": [
          "All the fire stars mostly don't match with Ibrahim {{fig:ibrahim}}, in terms child-birth."
        ]
      },
      {
        "t": "item",
        "label": "6",
        "paras": [
          "{{fig:musah}} **If it is found in h6**, it talks about body pain or your bones are paining all the time in your body. It also talks about things getting missing all the time without seeing them. It also talks about a sick person that may not make it."
        ]
      },
      {
        "t": "item",
        "label": "7",
        "paras": [
          "{{fig:musah}} **If it is found in h7**, it talks about a relationship or marriage problems but it is mostly good. It also talks about a fat/huge person in a relationship/marriage. It also talks about animals rearing in a chart."
        ]
      },
      {
        "t": "item",
        "label": "8",
        "paras": [
          "{{fig:musah}} **If it is found in h8**, it talks about a lot deaths or sicknesses in that month or year. It also talks about a lot calamities and bad news. Do the sadaka of a black sheep/goat."
        ]
      },
      {
        "t": "item",
        "label": "9",
        "paras": [
          "{{fig:musah}} **If it is found in h9**, it talks about a group of people that went to travel together to watch games, excursion, for religious purposes etc. It also talks about travelings that involves little suffering in it. Do the sadaka of fresh animal meat before you embark on that journey."
        ]
      },
      {
        "t": "item",
        "label": "10",
        "paras": [
          "{{fig:musah}} **If it is found in h10**, it talks about chieftaincy/rank or position in a company or a political post that many people are contesting for it. It is not good for the querent. There are a lot of enemies in it. It also talks about a lot strangers that you may get within that period. It also talks about work side enmity."
        ]
      },
      {
        "t": "item",
        "label": "11",
        "paras": [
          "{{fig:musah}} **If it is found in h11**, it talks about a lot of expectations that one is thinking about. It talks about a relationship or marriage that is good but a lot of people will be against it. It also talks about lost of things that will be gotten back."
        ]
      },
      {
        "t": "item",
        "label": "12",
        "paras": [
          "{{fig:musah}} **If it is found in h12**, it talks about a lot of enmity in one's life. It also talks about a lot of promises and fails in one's life. It also talks about envy and jealousy people around you."
        ]
      },
      {
        "t": "item",
        "label": "13",
        "paras": [
          "{{fig:musah}} **If it is found in h13**, it talks about calamity or bad news that may befall many people including the querent. It also talks about family and friends pressure on you. They are all expecting something from you all the time. It also talks about traveling that is good."
        ]
      },
      {
        "t": "item",
        "label": "14",
        "paras": [
          "{{fig:musah}} **If it is found in h14**, it talks about your cloth or shirt that was used to cast a spell on you many years ago so that you won't be able to make it in life. It also talks about a relationship or marriage that will be good. It also talks about a stranger that will visit you in a car or motor bike."
        ]
      },
      {
        "t": "item",
        "label": "15",
        "paras": [
          "{{fig:musah}} **If it is found in h15**, it talks about a relationship that is good but it is always difficult for both to stay together because of financial problems. It is always difficult for the man to provide for his family or the lady financially."
        ]
      },
      {
        "t": "item",
        "label": "16",
        "paras": [
          "{{fig:musah}} **If it is found in h16**, it talks about a stranger that will visit you at the end of the day or the week. It also talks about how people will run back to you for help after rejecting and running away from you. It also talks about you been the head of a family or a department which will creates a lot enmity for you at the end."
        ]
      }
    ]
  },
  {
    "id": "one-chart-many-people",
    "number": 23,
    "label": "Chapter Twenty Three",
    "title": "If You Want to Use One Chart and Attend to Many People",
    "kind": "prose",
    "manuscriptPage": 129,
    "blocks": [
      {
        "t": "item",
        "label": "1",
        "paras": [
          "After casting the chart, let the querent choose a star him/herself from the chart even if they are 20 clients, let each one chooses any star he/she wants, use the star as your sirri saael (secret of the querent)."
        ]
      },
      {
        "t": "item",
        "label": "2",
        "paras": [
          "After casting the chart, pick h1 fire element, h2 air element, h3 water element and h4 sand element and form a star. Use the star for interpretation. if they are 2,3, or 4, use the same method with h5, h6, h7 and h8 for the second client, use the same method with h9, h10, h11 and h12 for the third person. Then use the same method with h13, h14, h15 and h16 for the forth client but if they are more that 4 people then use method 1 above."
        ]
      },
      {
        "t": "item",
        "label": "3",
        "paras": [
          "Some also use just one star. Some scholars says that one star is enough for interpretation if one is very good in interpretation. Just make lines or line and come out with one star and use it to interpret to the client."
        ]
      },
      {
        "t": "item",
        "label": "4",
        "paras": [
          "There are many methods of checking or getting the sirri saael (secret of the querent). Use the ones you know very-well for each client."
        ]
      }
    ]
  },
  {
    "id": "enemies-working-against-you",
    "number": 24,
    "label": "Chapter Twenty Four",
    "title": "If One Wants to Know if His/Her Enemies Are Working Against Him/Her and How to Solve It",
    "kind": "prose",
    "manuscriptPage": 131,
    "blocks": [
      {
        "t": "p",
        "paras": [
          "Make your intentions and cast the chart. Pick h3, h7, h11 and h15 and form your new umuhat (mother stars). Cancel the rest of the chart and use the new mother stars to form another chart. Check the water element of the h13, if it is opened or closed. If it is opened then they are not doing anything or they are working on you spiritually but it is not working for them or you are spiritually stronger than them. If it is closed it means they are seriously working on you to destroy you. It means they will succeed if you don't wake up."
        ]
      }
    ]
  },
  {
    "id": "back-to-sender",
    "number": 25,
    "label": "Chapter Twenty Five",
    "title": "Back to Sender in Geomancy",
    "kind": "prose",
    "manuscriptPage": 132,
    "blocks": [
      {
        "t": "p",
        "paras": [
          "After knowing that your enemies are working against you, check the star if it is fire, air, water or sand star."
        ]
      },
      {
        "t": "item",
        "label": "1",
        "paras": [
          "**If it is fire star like Yussif {{fig:yussif}}, that is found in house 13**, write the symbol 5x16 on a plane sheet (paper). Make it a layer (talisman) with any thread and hang it on a tree where wind can be blowing it in a bush or outside town. Yussif has 5 dots that is why it's written 5x16 (all the 16 stars). So if it is ({{fig:kalla-allahu}}), ({{fig:musah}}), ({{fig:adam}}) as they are all fire stars.",
          "{{fig:kalla-allahu}} = 6x16, {{fig:musah}} = 8x16, {{fig:adam}} = 7x16",
          "They are hanged on a tree because they are fire stars that goes with air or wind. They are friends."
        ]
      },
      {
        "t": "item",
        "label": "2",
        "paras": [
          "**If it is an air star like Umar {{fig:umar}} that is found in house 13**, write the symbol 7x16 on a paper and fold it with a line/thread and put it inside fire to burn to ashes.",
          "{{fig:umar}} has 7 dots that is why it is 7x16 (all the 16 stars). So if it is {{fig:usman}}, it will be 6x16."
        ]
      },
      {
        "t": "note",
        "paras": [
          "{{fig:mahadi}} and {{fig:ali}} are air stars but their water elements are opened and can not be used. It is also folded and put inside fire because fire and air goes or move together. They are friends and very active when they are together."
        ]
      },
      {
        "t": "item",
        "label": "3",
        "paras": [
          "**If it is water stars like Issah {{fig:issah}}, Iddris {{fig:iddris}}, Ibrahim {{fig:ibrahim}} and Hassan & Hussein {{fig:hassan-hussein}}, all their water elements are opened and can not be used. It means if you get any of the above stars in house 13**, it means he/she is active in spirits and can not easily be defeated by his/her enemies."
        ]
      },
      {
        "t": "note",
        "paras": [
          "This only happens when one make an intention of knowing if his/her enemies are working against him/her and if they can defeat him/her or not."
        ]
      },
      {
        "t": "item",
        "label": "4",
        "paras": [
          "**If it is sand/earth stars like Ayubba {{fig:ayuba}}, that is found in house 13**, write the symbol 7x16 on a paper and fold it with any color of thread and bury it in a muddy place/water logged area. Ayubba has 7 dots that is why it is written 7x16 (all the 16 stars). So if it is ({{fig:sulemana}}) = 6x16."
        ]
      },
      {
        "t": "note",
        "paras": [
          "{{fig:nuhu}} and {{fig:yunus}} are also sand stars but their water elements are opened and can not be used. Also note that it is buried in water logged/muddy place because it is sand star and it goes with water. They are friends and moves together."
        ]
      }
    ]
  },
  {
    "id": "notes-on-back-to-sender",
    "number": 26,
    "label": "Chapter Twenty Six",
    "title": "Important Notes About Doing Back to Sender",
    "kind": "prose",
    "manuscriptPage": 136,
    "blocks": [
      {
        "t": "item",
        "label": "1",
        "paras": [
          "One have to make that intention before casting the chart, one can not just use any chart made for many intentions or reasons to do it."
        ]
      },
      {
        "t": "item",
        "label": "2",
        "paras": [
          "One have to be sure that it is fire, air or sand star that has it's water element closed. One can not use any water star to do it since their water elements are all opened."
        ]
      },
      {
        "t": "item",
        "label": "3",
        "paras": [
          "One can do it as much or as many times as he/she wishes since enmity can come at anytime. You can do it weekly, monthly, daily etc."
        ]
      }
    ]
  }
];
