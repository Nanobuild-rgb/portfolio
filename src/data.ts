// Single source of truth for site copy. Facts come from the resume, the Aug 2026 creative-portfolio PDF,
// certificates on the Desktop, project READMEs and git authorship. Fields marked TODO wait on Divyansh.
const img = (f: string) => `${import.meta.env.BASE_URL}img/${f}`

export const profile = {
  name: 'Divyansh Arora',
  roleLine: 'AI Product Manager in the making',
  rotating: ['AI products for Bharat', 'agents that stay safe', 'ERPs that replace Excel', 'briefs grounded in evidence'],
  intro:
    'PG Programme in Applied AI & Agentic Systems at Masters’ Union. BBA from Amity’s 3-Continents Programme with study in the UK and the USA. I turn real business problems into AI products and build the prototypes myself.',
  photo: '',
  email: 'divyansharora11062004@gmail.com',
  github: 'https://github.com/Nanobuild-rgb',
  linkedin: 'https://www.linkedin.com/in/divyansh-arora-ai-gen',
  location: 'New Delhi, India',
}

export const stats = [
  { value: 12, suffix: '', label: 'products & case studies built' },
  { value: 3, suffix: '', label: 'continents studied across' },
  { value: 35, suffix: '%', label: 'organic engagement lift, INBUSH 2025' },
  { value: 50, suffix: '+', label: 'digital assets designed' },
]

export const expertise = [
  {
    title: 'AI Product Thinking',
    body: 'Validate before building, define the metric that actually matters, and keep every requirement traceable to evidence.',
    chips: ['MVP validation', 'PRDs & briefs', 'Research synthesis', 'Metric design', 'Experiment critique', 'Stakeholder mgmt'],
  },
  {
    title: 'Building with AI',
    body: 'Agents, RAG assistants, voice-first Hinglish flows and MCP integrations, prototyped end to end.',
    chips: ['AI agents', 'RAG', 'Prompt engineering', 'MCP', 'Voice UX', 'n8n', 'Ollama', 'Next.js', 'React', 'Python', 'Streamlit'],
  },
  {
    title: 'Business & Operations',
    body: 'Grew up inside a textile trading business: finance, import logistics, sourcing and the people who run them.',
    chips: ['Financial modelling', 'Import logistics', 'Supplier sourcing', 'Bloomberg Terminal', 'Campaign strategy', 'Adobe CC'],
  },
]

export type TimelineItem = { when: string; title: string; org: string; points: string[]; kind: 'work' | 'edu' | 'lead' }

export const timeline: TimelineItem[] = [
  {
    when: 'Now',
    title: 'PG Programme in Applied AI & Agentic Systems',
    org: 'Masters’ Union',
    kind: 'edu',
    points: ['Applied AI Challenge (Aaina), Paytm × Sarvam Build for Bharat, InstaHelp and PhurrCart cases.'],
  },
  {
    when: 'Jul 2025 — Present',
    title: 'Founder’s Office Intern',
    org: 'Yash Textiles Pvt Ltd',
    kind: 'work',
    points: [
      'Financial models and cost analyses for wholesale fabric trading and import decisions.',
      'Vendor and supplier coordination: quotation requests and offer comparisons.',
      'Built the company ERP and B2B website.',
    ],
  },
  {
    when: 'Oct 2024 — Jan 2025',
    title: 'Operations & Social Outreach Intern',
    org: 'Manjil NGO',
    kind: 'work',
    points: ['Outreach campaigns that lifted programme enrolment 15%.', 'Digitised record-keeping, cutting admin processing time 20%.'],
  },
  {
    when: '2023 — 2025',
    title: 'Social Media Marketing Lead',
    org: 'Amity International Business School · INBUSH 2025',
    kind: 'lead',
    points: ['Owned the digital roadmap for INBUSH 2025: 35% organic engagement lift.', '50+ video edits and ad creatives; IEEE ceremony coordinator; Buddy Mentor 2023.'],
  },
  {
    when: 'May — Jul 2023',
    title: 'Financial Analyst & Import Logistics Intern',
    org: 'AR Fabrics Pvt Ltd',
    kind: 'work',
    points: [
      'Credit cycles, cash flow and working capital for high-volume wholesale: 15% better reporting accuracy.',
      'Supplier leads across the China–India trade corridor; ledger-to-digital migration.',
    ],
  },
  {
    when: 'Aug 2022 — Jun 2025',
    title: 'BBA, International Business (3-Continents Programme)',
    org: 'Amity University · London (UK) · Fairleigh Dickinson University (USA)',
    kind: 'edu',
    points: ['Dissertation: the role of international trade.', 'Cross-cultural management and global trade modules abroad.'],
  },
]

export type Category = 'AI Products' | 'Business Systems' | 'Strategy & Research'

export type Project = {
  id: string
  name: string
  what: string
  category: Category
  team: string
  status?: string
  stack: string[]
  image?: string
  logo?: string
  links?: { label: string; href: string }[]
  hue: number
}

export const projects: Project[] = [
  {
    id: 'kirana',
    name: 'Kirana Reorder Copilot',
    what: 'Voice-first Hindi/Hinglish copilot that tells a kirana merchant what to reorder, from 30 days of sales and cash on hand.',
    category: 'AI Products',
    team: 'Solo · Paytm × Sarvam Build for Bharat',
    stack: ['Python', 'Streamlit', 'Sarvam AI', 'Gemini'],
    image: img('kirana.webp'),
    links: [
      { label: 'Live app', href: 'https://paytm-merchant-copilot.streamlit.app/' },
      { label: 'Code', href: 'https://github.com/Nanobuild-rgb/paytm-merchant-copilot' },
    ],
    hue: 200,
  },
  {
    id: 'galla',
    name: 'Galla',
    what: 'Phone-first Hindi/English kirana app with voice commands and daily savings, plus a console for the platform’s merchant-ops team.',
    category: 'AI Products',
    team: 'Team · lead contributor',
    stack: ['Python', 'Voice', 'Hindi / English'],
    image: img('galla.webp'),
    links: [{ label: 'Code', href: 'https://github.com/A-d-i-t-y-a-20/PaytmBuildathon' }],
    hue: 160,
  },
  {
    id: 'aaina',
    name: 'Aaina AI Skin Advisor',
    what: 'Adaptive skincare consultation that builds a treat → hydrate → protect plan, with an "Ask Aaina" voice assistant.',
    category: 'AI Products',
    team: 'Team · Masters’ Union Applied AI Challenge (PS-14)',
    stack: ['JavaScript', 'Claude API', 'Supabase'],
    image: img('aaina.webp'),
    links: [{ label: 'Live demo', href: 'https://kenildholakiyapgpaias27-collab.github.io/Aaina-Skin-Care-/' }, { label: 'Code', href: 'https://github.com/kenildholakiyapgpaias27-collab/Applied-AI-challenge-' }],
    hue: 35,
  },
  {
    id: 'instahelp',
    name: 'InstaHelp Skill Coach',
    what: 'AI onboarding, training and coaching for Urban Company InstaHelp professionals, in Hindi, Kannada and English.',
    category: 'AI Products',
    team: 'Team 14 · built the prototype',
    stack: ['Next.js', 'TypeScript', 'Claude API'],
    image: img('instahelp.webp'),
    hue: 265,
  },
  {
    id: 'flipkart',
    name: 'Flipkart AI Electronics Advisor',
    what: 'RAG shopping assistant that answers and compares electronics from a 288-product Flipkart catalogue, with sources.',
    category: 'AI Products',
    team: 'Group · owned Phase 5 (testing)',
    stack: ['Python', 'ChromaDB', 'Streamlit', 'Gemini'],
    image: img('flipkart.webp'),
    links: [{ label: 'Code', href: 'https://github.com/bharat0722/flipkart-ai-advisor' }],
    hue: 45,
  },
  {
    id: 'groundwork',
    name: 'Groundwork',
    what: 'Paste customer feedback, get a product brief where every requirement links to the snippet that supports it.',
    category: 'AI Products',
    team: 'Solo',
    stack: ['Next.js', 'Claude API', 'Prisma'],
    image: img('groundwork.webp'),
    hue: 150,
  },
  {
    id: 'yash-web',
    name: 'Yash Textiles Website',
    what: 'B2B fabric showcase for the family business: fabric catalogue, garment-first fabric finder and swatch-request lead capture.',
    category: 'Business Systems',
    team: 'Solo · sole designer & developer',
    stack: ['JavaScript', 'CSS', 'Apps Script'],
    image: img('yash.webp'),
    hue: 45,
  },
  {
    id: 'fabric-erp',
    name: 'Fabric ERP',
    what: 'Self-hosted ERP (web + Android) for stock, orders, payments and brokers that replaced Excel and manual ledgers, including a Tally migration.',
    category: 'Business Systems',
    team: 'Solo · Yash Textiles',
    stack: ['Next.js', 'SQLite', 'Prisma', 'Capacitor'],
    logo: img('fabric-erp-logo.webp'),
    hue: 28,
  },
  {
    id: 'tip-of-tongue',
    name: 'Tip of Tongue AI',
    what: 'Reverse-dictionary mobile app: describe a word vaguely and an on-device model finds it.',
    category: 'AI Products',
    team: 'Solo',
    status: 'In development',
    stack: ['Expo', 'LLM', 'Ollama'],
    hue: 300,
  },
  {
    id: 'swiggy',
    name: 'Swiggy Food Agent',
    what: 'PydanticAI agent that discovers food on Swiggy’s MCP, with checkout split into a separate no-LLM script so the agent can’t spend money.',
    category: 'AI Products',
    team: 'Solo',
    stack: ['Python', 'PydanticAI', 'MCP'],
    hue: 22,
  },
  {
    id: 'phurrcart',
    name: 'PhurrCart: The 10-Minute Mirage',
    what: 'Quick-commerce data case: cleaned 13 sources and showed a dashboard 89% on-time rate was ~54% by customer OTP.',
    category: 'Strategy & Research',
    team: 'Team case · Navigator',
    stack: ['Python', 'pandas', 'Board deck'],
    hue: 10,
  },
  {
    id: 'invoice',
    name: 'Invoice Exception Concierge',
    what: 'Concierge MVP plan: catch AP invoice exceptions by hand for 2–3 SMBs to test willingness to pay before building.',
    category: 'Strategy & Research',
    team: 'Solo',
    stack: ['MVP design', 'Customer discovery', 'Excel'],
    hue: 45,
  },
]

export type Credential = { title: string; issuer: string; date: string; image?: string; href?: string }

export const credentials: Credential[] = [
  { title: 'Claude Code in Action', issuer: 'Anthropic', date: 'Apr 2026', image: img('cert-anthropic.webp'), href: 'https://verify.skilljar.com/c/pecibhbhgb5e' },
  { title: 'Forward Program', issuer: 'McKinsey.org', date: 'Jun 2026', image: img('cert-mckinsey.webp') },
  { title: 'AI Tools Workshop', issuer: 'be10x', date: 'Jun 2025', image: img('cert-be10x.webp') },
  { title: '3-Continents Program', issuer: 'Fairleigh Dickinson University × Amity', date: 'May 2024', image: img('cert-fdu.webp') },
  { title: 'Internship Certificate', issuer: 'Manjil NGO', date: 'Jan 2025', image: img('cert-manjil.webp') },
  { title: 'Bloomberg Market Concepts', issuer: 'Bloomberg', date: '' },
  { title: 'HSK Level 1 (Mandarin)', issuer: 'Chinese proficiency', date: '' },
]
