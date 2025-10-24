import { nanoid } from "nanoid/non-secure";
import type { ChatMessage } from "../types/chat";

type ToolInfo = {
  name: string;
  tagline: string;
  tone: string;
  highlights: string[];
  transition: string;
};

const TOOLS: ToolInfo[] = [
  {
    name: "Lover Art",
    tagline: "romantic visuals on demand",
    tone: "dreamy yet practical",
    highlights: [
      "AI se handcrafted vibes wale illustrations",
      "Customizable color palette aur typography presets",
      "Social media ready templates bina heavy editing"
    ],
    transition: "Agla gem tumhara content ko alag hi dimension dega"
  },
  {
    name: "Base 44",
    tagline: "brand storytelling ka hack",
    tone: "bold aur strategic",
    highlights: [
      "Rapid positioning frameworks jo brainstorming ko accelerate kare",
      "Starter pitch decks aur swiper copy blocks",
      "Creative constraints jo ideas ko polish karke ready-to-launch banaye"
    ],
    transition: "Ab thoda swag aur speed add karte hain scripting me"
  },
  {
    name: "Bhendi AI",
    tagline: "meme culture meets productivity",
    tone: "quirky aur street-smart",
    highlights: [
      "Hinglish tone me auto replies aur captions",
      "Spicy meme generators jo instantly viral feel dete hain",
      "Collab workflows WhatsApp aur Telegram creators ke saath"
    ],
    transition: "PDFs se pareshaan logon ke liye ek lifesaver ready rakha hai"
  },
  {
    name: "Light PDF",
    tagline: "no-fuss document ninja",
    tone: "sharp aur solution-driven",
    highlights: [
      "One-click PDF editing aur format conversion",
      "Offline mode for hustle-on-the-go creators",
      "Smart annotations jo team feedback ko streamline kare"
    ],
    transition: "Community build karne ke liye agla tool seriously underrated hai"
  },
  {
    name: "Vercept",
    tagline: "community insights on autopilot",
    tone: "analytical but friendly",
    highlights: [
      "AI-powered surveys jo deeper insights nikalte hain",
      "Instant visual dashboards for decision bursts",
      "Audience segmentation jo messaging ko laser focus kare"
    ],
    transition: "Outro me ek aisa tool jo tumhari prompts ko pro level ka bana dega"
  },
  {
    name: "Prommpt AI",
    tagline: "prompt engineering ka plug-n-play guru",
    tone: "mentor-like aur confident",
    highlights: [
      "Ready-to-use prompt packs for design, copy aur strategy",
      "Explainability mode jo har prompt ka logic breakdown kare",
      "Version control jisse tum apne best prompts clone kar sako"
    ],
    transition: "Yeh tha underrated gems ka lineup, ab finale ko tight banate hain"
  }
];

const ENERGY_LINES = [
  "Yo creators, kya haal! Aaj hum enter kar rahe hain ek secret vault me...",
  "Namaste hustlers, ready ho ek crazy discovery ride ke liye?",
  "Aaj ke video me main drop karne wala hoon kuch ase tools jo tumhe bilkul pata nahi honge!"
];

const CTA_LINES = [
  "Video end tak bane raho kyunki main share karne wala hoon ek ready-made Hinglish prompt bank!",
  "Stay till the finale for a bonus template jo tumhari productivity blow up kar dega.",
  "And ya, timestamps description me hain but trust me, pura flow dekh ke hi maza aayega."
];

function selectRandom<T>(items: T[]): T {
  return items[Math.floor(Math.random() * items.length)];
}

function createHookIntro(): string {
  const opener = selectRandom(ENERGY_LINES);
  const hook =
    "Main aaj reveal karne wala hoon 6 underrated gems jo tumhari creator game ko 10x kar denge.";
  const tease = [
    "From mindblowing visuals to auto community insights, yeh tools abhi bhi bilkul low-key hain.",
    "Aur sabse mast part — sab ke sab tumhare workflow ko Hinglish swag ke saath upgrade karne wale hain."
  ].join(" ");
  const cta = selectRandom(CTA_LINES);
  return [opener, hook, tease, cta].join(" ");
}

function buildSegmentScript(tool: ToolInfo): string {
  const intro = `${tool.name}: ${tool.tagline}. Tone: ${tool.tone}.`;
  const hooks = tool.highlights.map((point, idx) => `${idx + 1}. ${point}`).join("\n");
  const actionLine = `Use-case idea: ${createUseCase(tool.name)}.`;
  return [intro, hooks, actionLine, tool.transition].join("\n");
}

function createUseCase(name: string): string {
  switch (name) {
    case "Lover Art":
      return "Instagram reel intro + YouTube thumbnail combo within 10 minutes.";
    case "Base 44":
      return "Start a mini pitch deck for your next brand collab in a single batting session.";
    case "Bhendi AI":
      return "Auto-generate meme replies for your community to keep the chat spicy.";
    case "Light PDF":
      return "Turn your raw notes into a polished lead magnet PDF before launch day.";
    case "Vercept":
      return "Send a poll Friday night aur Saturday morning tak insights ready ho jayengi.";
    case "Prommpt AI":
      return "Clone your best performing prompts and ship them to your team instantly.";
    default:
      return "Deploy it this week and capture before-after metrics for your next post.";
  }
}

function buildFullFlow(): string {
  const intro = createHookIntro();
  const segments = TOOLS.map((tool) => `---\n${buildSegmentScript(tool)}`).join("\n");
  const outro =
    "Outro idea: \"Inme se kaunsa tool tum abhi try karoge? Comment me batao, aur agar ye vault pasand aaya toh share karo apni creator gang ke saath.\"";
  return [intro, segments, outro].join("\n");
}

function getSuggestions(): string[] {
  return [
    "Intro ko aur punchy banao",
    "Ek segment ko script karo",
    "Bonus offer ke ideas do",
    "Timeline ya pacing suggest karo"
  ];
}

function ensureHinglish(text: string): string {
  const replacements: Array<[RegExp, string]> = [
    [/\btools\b/gi, "tools"],
    [/\byou\b/gi, "tum"],
    [/\byour\b/gi, "tumhari"]
  ];
  return replacements.reduce((acc, [regex, target]) => acc.replace(regex, target), text);
}

export function generateAgentMessage(input: string, history: ChatMessage[]): ChatMessage {
  const lower = input.toLowerCase();
  let content: string;

  if (lower.includes("full flow") || lower.includes("full script")) {
    content = buildFullFlow();
  } else if (lower.includes("hook") || lower.includes("intro")) {
    content = createHookIntro();
  } else if (
    TOOLS.some((tool) => lower.includes(tool.name.toLowerCase())) ||
    lower.includes("segment")
  ) {
    const requested = TOOLS.filter((tool) => lower.includes(tool.name.toLowerCase()));
    if (requested.length === 0) {
      content = TOOLS.map((tool) => `${tool.name}:\n${buildSegmentScript(tool)}`).join("\n\n");
    } else {
      content = requested.map((tool) => buildSegmentScript(tool)).join("\n\n");
    }
  } else if (lower.includes("bonus") || lower.includes("cta")) {
    content =
      "Bonus CTA idea: \"Description me tumhe ek Notion tracker mil jayega jisme maine har tool ke setup steps aur ready-to-use prompts daale hain. Grab it, customize karo aur next 7 din me ek creative experiment zaroor shoot karo.\"";
  } else if (lower.includes("timeline") || lower.includes("pacing")) {
    content = [
      "Pacing breakdown:",
      "0:00 - 0:20 → High energy hook + why these underrated gems matter",
      "0:20 - 0:45 → Quick teaser reel with 2 punchy visuals (B-roll / text overlays)",
      "0:45 - 3:30 → Tool-by-tool breakdown (45s average per tool, keep visuals tight)",
      "3:30 - 4:00 → Bonus CTA + community challenge",
      "4:00 - 4:15 → Outro + subscribe reminder with Hinglish flair"
    ].join("\n");
  } else {
    const hook = createHookIntro();
    content = [
      ensureHinglish(
        "Main tumhara Hinglish scripting partner hoon. Bolo tumhe kis part me madad chahiye: hook, segment scripts, b-roll cues ya bonus CTA?"
      ),
      "",
      `Fresh hook suggestion:\n${hook}`
    ].join("\n");
  }

  const message: ChatMessage = {
    id: nanoid(),
    role: "assistant",
    content: ensureHinglish(content),
    createdAt: Date.now(),
    meta: {
      suggestions: getSuggestions()
    }
  };

  return message;
}
