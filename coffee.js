// "How to make coffee" in ASL gloss, shown in the Coffee tab.
//
// Each step has a title and one or more lines. A line has:
//   gloss  - the signs, in gloss
//   nmm    - optional non-manual marker held over the line (top, t, y/n, nod...)
//   note   - optional note on how to sign it
//   english - optional English meaning
window.COFFEE = {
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
