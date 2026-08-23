export type ChatRole = "bot" | "user"

export interface ChatMessage {
  id: string
  role: ChatRole
  text: string
}

export interface BotReply {
  text: string
  chips?: string[]
}

interface Rule {
  keys: string[]
  reply: BotReply
}

export const OPENING_MESSAGE: ChatMessage = {
  id: "seed",
  role: "bot",
  text:
    "Hey there. I'm the dedbot demo bot — the same product you'd be buying, answering questions about itself.\nAsk me anything, or tap a topic below.",
}

export const OPENING_CHIPS = [
  "What does dedbot do?",
  "Pricing",
  "How fast is setup?",
  "Integrations",
  "Security",
]

const RULES: Rule[] = [
  {
    keys: ["hello", "hi", "hey", "yo", "good morning", "good afternoon", "sup", "hallo"],
    reply: {
      text: "Hello! Good instinct, testing the bot before buying the bot.\nWhat can I tell you — pricing, setup, integrations, or security?",
      chips: ["Pricing", "How fast is setup?", "Security"],
    },
  },
  {
    keys: ["what do you do", "what does dedbot do", "what is dedbot", "who are you", "what are you", "about dedbot", "product", "overview"],
    reply: {
      text: "dedbot is an AI chatbot you train on your own material — help centre, docs, Notion, past tickets, your whole site.\nIt then answers customers in 42 languages, cites the source it used, and hands the genuinely tricky cases to a human with full context attached.\nAverage result: 68% of conversations resolved without anyone on your team touching them.",
      chips: ["How fast is setup?", "Will it make things up?", "Pricing"],
    },
  },
  {
    keys: ["price", "pricing", "cost", "how much", "plans", "plan", "billing", "subscription", "per month", "quote"],
    reply: {
      text: "Three tiers:\n• Playground — $0, 200 conversations a month, one bot.\n• Studio — $99/mo (or $79 billed yearly), 3,000 conversations, unlimited sources, human handoff.\n• Scale — $499/mo (or $399 yearly), SSO, SLA, EU or US data residency, dedicated review.\nEvery paid plan starts with a 14-day trial and no card required.",
      chips: ["What's in Studio?", "Do you offer a free trial?", "Talk to a human"],
    },
  },
  {
    keys: ["studio", "what's in studio", "whats in studio", "most popular", "which plan"],
    reply: {
      text: "Studio is where most teams land: 3,000 conversations a month, unlimited knowledge sources, 42 languages, human handoff to Slack or email, answer review workflow, and full analytics.\nNeed SSO, an SLA or a private model deployment? That's Scale.",
      chips: ["Pricing", "Integrations", "Security"],
    },
  },
  {
    keys: ["free trial", "trial", "demo", "try it", "test it", "free plan", "free"],
    reply: {
      text: "Yes — 14 days, full Studio features, no card. You can also stay on Playground free forever with 200 conversations a month.\nWant a live walkthrough with a human instead? I can pass this chat over and someone replies within one business day.",
      chips: ["Talk to a human", "How fast is setup?"],
    },
  },
  {
    keys: ["setup", "set up", "install", "how fast", "how long", "get started", "onboarding", "start"],
    reply: {
      text: "About an afternoon, honestly.\n1. Point dedbot at your sources (sitemaps, PDFs, Notion, Zendesk, Intercom).\n2. It indexes and drafts suggested answers — you approve or correct them.\n3. Paste one script tag, or connect Slack, WhatsApp and the API.\nMedian time from signup to first resolved conversation: 6 hours.",
      chips: ["Integrations", "Will it make things up?", "Pricing"],
    },
  },
  {
    keys: ["integrat", "slack", "shopify", "zendesk", "intercom", "hubspot", "salesforce", "whatsapp", "api", "connect", "webhook", "notion", "stripe", "crm"],
    reply: {
      text: "Native connectors: Zendesk, Intercom, HubSpot, Salesforce, Slack, WhatsApp, Telegram, Shopify, Notion, Confluence, Google Drive and any public sitemap.\nEverything else goes through the REST API and webhooks — events, transcripts, and a streaming endpoint if you want dedbot inside your own UI.",
      chips: ["Security", "How fast is setup?", "Pricing"],
    },
  },
  {
    keys: ["secur", "gdpr", "soc", "compliance", "privacy", "data", "hosting", "residency", "encrypt", "hipaa", "safe"],
    reply: {
      text: "SOC 2 Type II and GDPR compliant, ISO 27001 in progress.\nYour data is encrypted in transit and at rest, never used to train shared models, and you pick EU or US residency on Scale.\nWe support DPA signing, data-retention windows you control, and one-click deletion of every stored transcript.",
      chips: ["Pricing", "Talk to a human"],
    },  
  },
  {
    keys: ["hallucinat", "make things up", "make stuff up", "wrong answer", "accurate", "accuracy", "confiden", "invent", "lie", "citation", "cite", "trust"],
    reply: {
      text: "Grounded answers only. Every reply is generated from retrieved passages from your own content, and each one ships with a citation the reader can open.\nYou set a confidence threshold — below it, dedbot says \"I'm not certain\" and escalates instead of guessing. Wrong answers get a one-click correction that re-trains instantly.",
      chips: ["What if it doesn't know?", "How fast is setup?"],
    },
  },
  {
    keys: ["doesn't know", "doesnt know", "dont know", "doesn't know the answer", "escalate", "handoff", "hand off", "human hand", "agent", "what if it can't", "complex"],
    reply: {
      text: "Then it stops. dedbot detects low confidence or an angry tone and routes the conversation to a human — with the full transcript, a summary, the customer's order history and a suggested next step.\nNo dead ends, no customer repeating themselves.",
      chips: ["Talk to a human", "Analytics"],
    },
  },
  {
    keys: ["analytic", "report", "metrics", "dashboard", "measure", "insight", "deflection", "performance"],
    reply: {
      text: "The dashboard tracks resolution rate, deflection, handoff reasons, CSAT, response time and the exact questions your docs failed to answer.\nThat last one is the goldmine — it tells you what to write next.",
      chips: ["What does dedbot do?", "Pricing"],
    },
  },
  {
    keys: ["language", "languages", "multilingual", "translate", "spanish", "german", "french", "japanese"],
    reply: {
      text: "42 languages, detected automatically per message — no separate bot per locale.\nTone, formality and vocabulary stay consistent because they're set once at the bot level, then applied across every language.",
      chips: ["What does dedbot do?", "Integrations"],
    },
  },
  {
    keys: ["custom", "brand", "tone", "voice", "personality", "style", "look", "widget", "colours", "colors", "design"],
    reply: {
      text: "Full control of voice: pick a tone preset or paste a few paragraphs describing how your brand sounds. Set length, emoji policy, formality and what it must never say.\nThe widget is customisable too — colours, position, avatar, launcher copy — and you can run dedbot headless inside your own interface.",
      chips: ["How fast is setup?", "Pricing"],
    },
  },
  {
    keys: ["human", "person", "sales", "someone", "representative", "support team", "email", "contact", "call"],
    reply: {
      text: "Happy to. This conversation is now flagged for handoff — a human from the dedbot team will reply within one business day.\nIf you'd rather skip the queue: hello@dedbot.ai, or the booking link in the footer.",
      chips: ["Pricing", "What does dedbot do?"],
    },
  },
  {
    keys: ["competitor", "intercom fin", "zendesk ai", "vs", "difference", "better than", "why you"],
    reply: {
      text: "Helpdesk AI is usually bolted onto a ticketing tool. dedbot is source-agnostic and channel-agnostic — it reads your docs, your tickets, your site, and answers wherever the customer already is.\nTeams typically keep their helpdesk and run dedbot in front of it. Median deflection after 30 days: 68%.",
      chips: ["Pricing", "Integrations"],
    },
  },
  {
    keys: ["cancel", "refund", "contract", "lock-in", "commitment"],
    reply: {
      text: "Monthly plans cancel any time, no exit interview. Yearly plans can be cancelled mid-term and we prorate the unused months.\nYour knowledge base exports as JSON whenever you want it.",
      chips: ["Pricing", "Talk to a human"],
    },
  },
  {
    keys: ["thank", "thanks", "cheers", "nice one", "great", "awesome", "perfect"],
    reply: {
      text: "Any time. That's the job.\nAnything else you want to poke at?",
      chips: ["Pricing", "Security", "Analytics"],
    },
  },
  {
    keys: ["bye", "goodbye", "see you", "later", "cya"],
    reply: {
      text: "See you. And remember — 68% of these conversations never need a human.\nPrefer to keep talking? I'm here all night, every night.",
      chips: ["Pricing", "How fast is setup?"],
    },
  },
]

const FALLBACK: BotReply = {
  text: "That one's outside what I was given sources for — which is exactly the moment a production dedbot would hand you to a human rather than improvise.\nTry pricing, setup, integrations, security, analytics, or tone and branding.",
  chips: ["Pricing", "How fast is setup?", "Integrations", "Security"],
}

export function getBotReply(rawInput: string): BotReply {
  const input = ` ${rawInput.toLowerCase().replace(/[^a-z0-9\s'?.!-]/g, " ").replace(/\s+/g, " ")} `

  for (const rule of RULES) {
    for (const key of rule.keys) {
      if (input.includes(key)) return rule.reply
    }
  }

  return FALLBACK
}

export function typingDelay(text: string): number {
  return Math.min(2200, 520 + text.length * 11)
}
