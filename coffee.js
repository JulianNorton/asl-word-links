// "How to make French press coffee" in ASL gloss, shown in the French press tab.
//
// Each step has a title and one or more lines. A line has:
//   gloss   - the signs, in gloss
//   nmm     - optional non-manual marker held over the line (top, t, y/n, nod...)
//   note    - optional note on how to sign it
//   english - optional English meaning
//
// "signs" maps each sign in the gloss to its Handspeak page. In the tab, any sign listed
// here becomes a link (lowercase add-ons like COFFEE-grounds or POUR-into, "+", and the
// "fs-" fingerspelling prefix still link to the main sign). Signs missing from the list
// show as plain text.
//
// FRENCH PRESS: FRENCH^CL:C-plunger. Sign FRENCH, then a C hand on the non-dominant side
// (the glass jug) with the dominant hand pushing a plunger down into it. Suggested by a Deaf
// signer who has made French press coffee for about 20 years.
window.COFFEE = {
  signs: {
    "COFFEE":  "https://www.handspeak.com/word/415/",
    "FRENCH":  "https://www.handspeak.com/word/4105/",  // same sign as FRANCE
    "MAKE":    "https://www.handspeak.com/word/1331/",
    "HOW":     "https://www.handspeak.com/word/1067/",
    "FIRST":   "https://www.handspeak.com/word/801/",
    "GET":     "https://www.handspeak.com/word/901/",
    "BEAN":    "https://www.handspeak.com/word/7494/",  // Handspeak fingerspells BEAN
    "GRIND":   "https://www.handspeak.com/word/7393/",
    "MACHINE": "https://www.handspeak.com/word/1328/",
    "WATER":   "https://www.handspeak.com/word/2360/",
    "BOIL":    "https://www.handspeak.com/word/6165/",
    "PUT-IN":  "https://www.handspeak.com/word/248/",   // INSERT: "to put or fit something into another thing"
    "TURN-ON": "https://www.handspeak.com/word/1798/",  // make an electronic device start working
    "POUR":    "https://www.handspeak.com/word/1690/",
    "TIMER":   "https://www.handspeak.com/word/8750/",
    "MINUTE":  "https://www.handspeak.com/word/1392/",
    "HALF":    "https://www.handspeak.com/word/971/",
    "SEC":     "https://www.handspeak.com/word/1905/",  // second (time), a fingerspelled loan sign #SEC
    "START":   "https://www.handspeak.com/word/2069/",
    "WAIT":    "https://www.handspeak.com/word/2341/",
    "FINISH":  "https://www.handspeak.com/word/795/",
    "CL:C":    "https://www.handspeak.com/word/5855/",  // general CLASSIFIER page (no page for CL:C alone)
    "CL:S":    "https://www.handspeak.com/word/5855/",  // general CLASSIFIER page (no page for CL:S alone)
    "SLOW":    "https://www.handspeak.com/word/1992/",
    "CUP":     "https://www.handspeak.com/word/521/",
    "DRINK":   "https://www.handspeak.com/word/627/",
    // Not linked on purpose: GRINDER has no Handspeak entry, and
    // Handspeak's PLUNGER is the drain plunger, so the press's plunger is a classifier (CL:S).
  },
  title: "How to make French press coffee",
  steps: [
    { title: "Introduce the topic", lines: [
      { nmm: "top", gloss: "FRENCH^CL:C-plunger COFFEE, MAKE HOW?", english: "French press coffee, how do you make it?" },
      { gloss: "FRENCH^CL:C-plunger", note: "French press: sign FRENCH, then C hand on your non-dominant side (the jug), dominant hand pushes the plunger down into it" },
    ]},
    { title: "Gather supplies", lines: [
      { gloss: "FIRST, GET-supplies: COFFEE fs-BEAN, GRIND MACHINE, FRENCH^CL:C-plunger, WATER BOIL",
        note: "GRIND MACHINE = grinder",
        english: "First, get your supplies: coffee beans, a grinder, the French press and boiling water." },
    ]},
    { title: "Grind the beans", lines: [
      { gloss: "COFFEE fs-BEAN PUT-IN GRIND MACHINE" },
      { gloss: "MACHINE TURN-ON, GRIND", english: "Put the beans in the grinder and grind them." },
    ]},
    { title: "Put the grounds in the press", lines: [
      { gloss: "COFFEE-grounds PUT-IN FRENCH^CL:C-plunger", english: "Put the coffee grounds in the French press." },
    ]},
    { title: "Pour in the boiling water", lines: [
      { nmm: "t", gloss: "WATER BOIL" },
      { gloss: "POUR-into FRENCH^CL:C-plunger", english: "Pour the boiling water into the French press." },
    ]},
    { title: "Set a timer and wait 3½ minutes", lines: [
      { gloss: "TIMER 3-MINUTE HALF, START",
        note: "3-MINUTE is one sign: MINUTE made with a 3 handshape",
        english: "Set a timer for three and a half minutes." },
      { gloss: "or: TIMER 3-MINUTE 30 #SEC, START", note: "same thing, as 3 minutes 30 seconds" },
      { gloss: "WAIT", note: "hold the sign, wiggle fingers" },
    ]},
    { title: "Push the plunger down", lines: [
      { gloss: "TIMER FINISH" },
      { gloss: "CL:S PUSH-DOWN SLOW",
        note: "CL:S = fist gripping the plunger knob, pressed straight down",
        english: "When the timer goes off, slowly push the plunger down." },
    ]},
    { title: "Pour and drink", lines: [
      { gloss: "COFFEE POUR-into CUP. DRINK" },
    ]},
  ],
  // Full sequence in one block
  full: [
    "FIRST, GET-supplies: COFFEE fs-BEAN, GRIND MACHINE, FRENCH^CL:C-plunger, WATER BOIL.",
    "fs-BEAN PUT-IN GRIND MACHINE. GRIND.",
    "COFFEE-grounds PUT-IN FRENCH^CL:C-plunger.",
    "WATER BOIL POUR-into FRENCH^CL:C-plunger.",
    "TIMER 3-MINUTE HALF, START. WAIT.",
    "TIMER FINISH. CL:S PUSH-DOWN SLOW.",
    "COFFEE POUR-into CUP. DRINK.",
  ],
};
