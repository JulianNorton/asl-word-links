// "How to make coffee" in ASL gloss, shown in the Coffee tab.
//
// Each step has a title and one or more lines. A line has:
//   gloss  - the signs, in gloss
//   nmm    - optional non-manual marker held over the line (top, t, y/n, nod...)
//   note   - optional note on how to sign it
//   english - optional English meaning
//
// "signs" maps each sign in the gloss to its Handspeak page. In the Coffee tab, any sign
// listed here becomes a link (lowercase add-ons like COFFEE-grounds or POUR-into, and "+",
// still link to the main sign). Signs missing from the list just show as plain text.
window.COFFEE = {
  signs: {
    "COFFEE":  "https://www.handspeak.com/word/415/",
    "MAKE":    "https://www.handspeak.com/word/1331/",
    "HOW":     "https://www.handspeak.com/word/1067/",
    "FIRST":   "https://www.handspeak.com/word/801/",
    "GET":     "https://www.handspeak.com/word/901/",
    "CUP":     "https://www.handspeak.com/word/521/",
    "WATER":   "https://www.handspeak.com/word/2360/",
    "MACHINE": "https://www.handspeak.com/word/1328/",
    "CL:C":    "https://www.handspeak.com/word/5855/",  // general CLASSIFIER page (no page for CL:C alone)
    "POUR":    "https://www.handspeak.com/word/1690/",
    "FILTER":  "https://www.handspeak.com/word/10123/",
    "PUT-IN":  "https://www.handspeak.com/word/248/",   // INSERT: "to put or fit something into another thing"
    "SCOOP":   "https://www.handspeak.com/word/8631/",
    "TURN-ON": "https://www.handspeak.com/word/1798/",  // make an electronic device start working
    "WAIT":    "https://www.handspeak.com/word/2341/",
    "FEW":     "https://www.handspeak.com/word/780/",
    "MINUTE":  "https://www.handspeak.com/word/1392/",
    "SMELL":   "https://www.handspeak.com/word/1997/",
    "GOOD":    "https://www.handspeak.com/word/926/",
    "HOLD":    "https://www.handspeak.com/word/1043/",
    "YOU":     "https://www.handspeak.com/word/2448/",
    "WANT":    "https://www.handspeak.com/word/2347/",
    "MILK":    "https://www.handspeak.com/word/1382/",
    "SUGAR":   "https://www.handspeak.com/word/2111/",
    "STIR":    "https://www.handspeak.com/word/4170/",
    "FINISH":  "https://www.handspeak.com/word/795/",
    "READY":   "https://www.handspeak.com/word/4205/",
    "DRINK":   "https://www.handspeak.com/word/627/",
  },
  title: "How to make coffee",
  steps: [
    { title: "Introduce the topic", lines: [
      { nmm: "top", gloss: "COFFEE MAKE, HOW?", english: "Coffee, making it, how?" },
    ]},
    { title: "Gather supplies", lines: [
      { gloss: "FIRST, GET-supplies: CUP, COFFEE-grounds, WATER, MACHINE" },
    ]},
    { title: "Fill the water", lines: [
      { gloss: "WATER, CL:C POUR-into MACHINE", note: "CL:C = hold container" },
    ]},
    { title: "Add the coffee", lines: [
      { gloss: "FILTER PUT-IN" },
      { gloss: "COFFEE-grounds SCOOP+ PUT-IN", note: "2 SCOOP" },
    ]},
    { title: "Start the machine", lines: [
      { gloss: "MACHINE TURN-ON" },
      { gloss: "WAIT", note: "hold the sign, wiggle fingers" },
    ]},
    { title: "Wait while it brews", lines: [
      { nmm: "t", gloss: "FEW MINUTE WAIT, SMELL GOOD" },
    ]},
    { title: "Pour", lines: [
      { gloss: "CL:C HOLD", note: "CL:C = cup" },
      { gloss: "COFFEE POUR-into CUP" },
    ]},
    { title: "Add extras (a yes/no question)", lines: [
      { nmm: "y/n", gloss: "YOU WANT MILK SUGAR?", note: "eyebrows up" },
      { nmm: "nod", gloss: "MILK PUT-IN, STIR", note: "the answer" },
    ]},
    { title: "Finish", lines: [
      { gloss: "FINISH. COFFEE READY. DRINK" },
    ]},
  ],
  // Full sequence in one block
  full: [
    "FIRST, GET-supplies: CUP, COFFEE-grounds, WATER, MACHINE.",
    "WATER POUR-into MACHINE.",
    "FILTER PUT-IN. COFFEE-grounds SCOOP+ PUT-IN.",
    "MACHINE TURN-ON. WAIT.",
    "FINISH-brewing. COFFEE POUR-into CUP.",
    "MILK SUGAR PUT-IN, STIR.",
    "FINISH. DRINK.",
  ],
};
