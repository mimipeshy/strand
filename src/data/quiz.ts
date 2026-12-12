export type QuestionId = "texture" | "concern" | "porosity" | "styling" | "routine";
export type Answers = Partial<Record<QuestionId, string>>;

export interface Option {
  value: string;
  label: string;
  hint?: string;
}
export interface Question {
  id: QuestionId;
  title: string;
  subtitle?: string;
  options: Option[];
}

export const questions: Question[] = [
  {
    id: "texture",
    title: "What best describes your natural hair texture?",
    options: [
      { value: "straight", label: "Straight", hint: "Little to no curl pattern" },
      { value: "wavy", label: "Wavy", hint: "Loose, S-shaped bends" },
      { value: "curly", label: "Curly", hint: "Defined spirals or ringlets" },
      { value: "coily", label: "Coily or kinky", hint: "Tight coils or zig-zag patterns" },
    ],
  },
  {
    id: "concern",
    title: "What do you most want to improve?",
    options: [
      { value: "moisture", label: "Dryness and moisture" },
      { value: "breakage", label: "Breakage and strength" },
      { value: "length", label: "Keeping my length" },
      { value: "frizz", label: "Frizz and definition" },
      { value: "scalp", label: "Scalp comfort and build-up" },
    ],
  },
  {
    id: "porosity",
    title: "How does your hair react to water and products?",
    subtitle: "Not sure? Pick the closest, or choose “I'm not sure”.",
    options: [
      { value: "low", label: "Slow to absorb", hint: "Water beads up and products sit on top" },
      { value: "high", label: "Soaks up fast", hint: "Gets wet quickly, dries quickly, frizzes easily" },
      { value: "mid", label: "Somewhere in between", hint: "Takes products well and holds a style" },
      { value: "unsure", label: "I'm not sure" },
    ],
  },
  {
    id: "styling",
    title: "How do you usually style your hair?",
    options: [
      { value: "heat", label: "With regular heat", hint: "Blow-dryer, flat iron or curling tools" },
      { value: "natural", label: "Air-dried or wash-and-go" },
      { value: "protective", label: "Protective styles", hint: "Braids, twists, locs" },
      { value: "mixed", label: "A bit of everything" },
    ],
  },
  {
    id: "routine",
    title: "How much time do you want to give your routine?",
    options: [
      { value: "minimal", label: "As little as possible" },
      { value: "balanced", label: "A few simple steps" },
      { value: "ritual", label: "I love a full wash-day ritual" },
    ],
  },
];

export interface QuizResult {
  title: string;
  summary: string;
  steps: string[];
  focus: string[];
  products: string[];
  avoid: string[];
  notes: string[];
  links: { label: string; href: string; primary?: boolean }[];
  copyText: string;
}

const textureName: Record<string, string> = { straight: "Straight", wavy: "Wavy", curly: "Curly", coily: "Coily" };

const textureTips: Record<string, string[]> = {
  straight: [
    "Straight hair shows oil sooner, so keep conditioner on mid-lengths and ends and leave the roots light.",
    "Lightweight formulas usually suit straight hair better than heavy butters and thick oils.",
  ],
  wavy: [
    "Waves often sit between light and rich, so layer products thinly and build up only if you need to.",
    "Detangle when hair is wet and conditioned, and avoid brushing dry waves, which can break up the pattern.",
  ],
  curly: [
    "Scalp oils travel slowly down curls, so conditioner and leave-in moisture do a lot of the work.",
    "Detangle gently when wet and conditioned, starting at the ends and working upwards.",
  ],
  coily: [
    "Coily hair has many bends, which can make it drier and more fragile, so favour moisture, gentle handling and low-tension styles.",
    "Work in small sections on wash day so detangling stays gentle and products reach every strand.",
  ],
};

const concernName: Record<string, string> = {
  moisture: "Moisture-first",
  breakage: "Strength-first",
  length: "Length retention",
  frizz: "Definition and frizz",
  scalp: "Scalp comfort",
};

const concernPhrase: Record<string, string> = {
  moisture: "keeping moisture in",
  breakage: "reducing breakage",
  length: "keeping the length you grow",
  frizz: "defining curl and calming frizz",
  scalp: "a comfortable, balanced scalp",
};

const concernProducts: Record<string, string[]> = {
  moisture: ["Hydrating conditioner", "Leave-in conditioner", "Deep conditioner or hair mask", "Lightweight oil for sealing"],
  breakage: ["Deep conditioner", "Wide-tooth comb or detangling brush", "Satin or silk accessories"],
  length: ["Gentle shampoo", "Deep conditioner", "Satin or silk bonnet or pillowcase", "Oil for sealing ends"],
  frizz: ["Leave-in conditioner", "Styling cream or gel", "Microfibre towel or cotton T-shirt", "Diffuser"],
  scalp: ["Gentle or clarifying shampoo", "Scalp-friendly conditioner", "Lightweight scalp oil or serum", "Soft scalp brush"],
};

const concernAvoid: Record<string, string[]> = {
  moisture: ["Very hot water when washing", "Skipping conditioner on the ends"],
  breakage: ["Detangling dry hair roughly", "Tight styles that pull at the hairline"],
  length: ["Cotton pillowcases and rough towels that rub the hair", "Skipping gentle detangling"],
  frizz: ["Touching hair while it dries", "Rubbing hair with a rough towel"],
  scalp: ["Scratching with your nails", "Letting heavy products build up on the scalp"],
};

const porosityTip: Record<string, string> = {
  low: "Hair that is slow to absorb usually prefers lightweight products applied to damp hair, and gentle warmth (a warm towel or steam) can help conditioner sink in.",
  high: "Hair that absorbs fast often loses moisture just as fast, so layer a leave-in with a light sealant and avoid excessive heat.",
  mid: "Hair that behaves in between usually does well with a simple, balanced routine, so keep it simple and adjust as you learn what it likes.",
  unsure: "No problem: start with a balanced routine and adjust based on how your hair feels a day or two after washing.",
};

const stylingTip: Record<string, string> = {
  heat: "Use a heat protectant every time, keep tools at the lowest temperature that works, and give your hair heat-free days.",
  natural: "For air-dried styles, apply products to soaking-wet hair and let it dry undisturbed to cut down on frizz.",
  protective: "Keep tension low, moisturise your scalp and lengths while the style is in, and don't leave it in longer than recommended.",
  mixed: "Rotate heat, protective and air-dried styles so no single method does all the work.",
};

const routineLine: Record<string, string> = {
  minimal: "We kept it to the essentials.",
  balanced: "It fits in a few simple steps.",
  ritual: "It makes the most of a full wash-day ritual.",
};

function stepsFor(routine: string, concern: string): string[] {
  const cleanse =
    concern === "scalp"
      ? "Cleanse: focus shampoo on the scalp and massage gently with your fingertips, not your nails."
      : "Cleanse: shampoo the scalp and let the suds rinse down the lengths.";
  if (routine === "minimal") {
    return [cleanse, "Condition: smooth through mid-lengths to ends, then rinse.", "Leave-in: add a light layer to damp hair before styling."];
  }
  if (routine === "ritual") {
    return [
      "Prep (optional): a pre-wash oil or conditioner on dry ends.",
      cleanse,
      "Deep condition: leave on for the time given on the label.",
      "Condition and detangle gently, in sections.",
      "Leave-in plus a light seal on the ends.",
      "Style and protect: use heat protectant, or choose a low-tension style.",
    ];
  }
  return [
    cleanse,
    "Condition: work through with your fingers or a wide-tooth comb.",
    "Leave-in: apply to damp hair, then style as usual.",
    "Weekly or fortnightly: swap in a deep conditioner or hair mask.",
  ];
}

export function buildResult(a: Answers): QuizResult {
  const texture = a.texture ?? "curly";
  const concern = a.concern ?? "moisture";
  const porosity = a.porosity ?? "unsure";
  const styling = a.styling ?? "mixed";
  const routine = a.routine ?? "balanced";

  const title = `${textureName[texture] ?? "Your"} hair · ${concernName[concern] ?? "Balanced"}`;
  const summary = `A routine built around ${concernPhrase[concern] ?? "healthy hair"} for ${(textureName[texture] ?? "your").toLowerCase()} hair. ${routineLine[routine] ?? ""}`.trim();

  const products = [...(concernProducts[concern] ?? [])];
  if (styling === "heat" && !products.includes("Heat protectant")) products.push("Heat protectant");

  const notes = ["This quiz offers general hair-care guidance, not medical advice."];
  if (concern === "length") notes.push("Hair growth varies from person to person and no product can guarantee it. Reducing breakage is how you keep the length you grow.");
  if (concern === "scalp") notes.push("If you have persistent itching, flaking, pain or hair loss, please speak to a doctor or dermatologist.");

  const concernLink =
    concern === "length" || concern === "breakage"
      ? { label: "Growth and length retention", href: "/hair-growth" }
      : { label: "Hair-care routines", href: "/hair-care" };

  const links = [
    { label: "Browse product guides", href: "/product-guides", primary: true },
    { label: `${textureName[texture] ?? "Your"} hair guides`, href: "/hair-types" },
    concernLink,
  ];

  const steps = stepsFor(routine, concern);
  const focus = [...(textureTips[texture] ?? []), porosityTip[porosity] ?? "", stylingTip[styling] ?? ""].filter(Boolean);
  const avoid = concernAvoid[concern] ?? [];

  const copyText = [
    `My Strands & Glow routine: ${title}`,
    "",
    summary,
    "",
    "Wash-day outline:",
    ...steps.map((s, i) => `${i + 1}. ${s}`),
    "",
    "Product types to look at: " + products.join(", "),
    "",
    "Mistakes to skip: " + avoid.join("; "),
  ].join("\n");

  return { title, summary, steps, focus, products, avoid, notes, links, copyText };
}