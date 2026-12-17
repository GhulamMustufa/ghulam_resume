import type { BlogPost } from '@/types/blog'

export const blogPosts: BlogPost[] = [
  {
    slug: 'llm-guardrails-checklist-before-you-launch',
    title: 'LLM Guardrails Checklist: 15 Checks Before You Launch an AI Feature',
    subtitle:
      'Checks I run before an AI feature touches customers, money, or records: input/output checks, human approval, evals, cost caps, privacy, rollback.',
    description:
      'LLM guardrails checklist for founders: 15 checks before launch — prompt injection, output validation, human approval, evals, cost caps, privacy, logging, rollback.',
    pillar: 'AI Systems',
    publishedAt: '2026-12-21',
    updatedAt: '2026-12-21',
    readingTime: '7 min read',
    tags: ['LLM Guardrails', 'AI Launch Checklist', 'Human-in-the-Loop', 'AI Evals', 'Prompt Injection', 'AI Agents'],
    relatedProjectSlug: 'omnibid',
    relatedServiceSlug: 'ai-automation-agents',
    relatedPostSlugs: [
      'confidence-gated-human-approvals-agentic-saas',
      'how-much-does-it-cost-to-build-an-ai-saas',
    ],
    invariant: 'AI suggests, code checks, and a human approves anything risky.',
    tldr: [
      'Check both sides of the model: validate what goes in, validate what comes out, and never let the AI act on money, customer messages, or hard-to-undo records without human approval.',
      'Add an eval set you re-run on every prompt or model change, hard caps on cost and retries, clear rules for data sent to the provider, plus logs and a kill switch.',
      'This needs no big platform. Fifteen small checks, mostly plain code, separate a demo that impressed you from a feature you can defend to a customer.',
    ],
    architectureFlow: {
      title: 'The Launch Gate, End to End',
      steps: [
        { label: '1. Input checks', detail: 'Format, permissions, injection patterns — before the model runs' },
        { label: '2. Model draft', detail: 'The AI proposes; it executes nothing' },
        { label: '3. Output checks', detail: 'Schema, claims, allowed values verified in code' },
        { label: '4. Human approval', detail: 'Risky or uncertain items wait for review' },
        { label: '5. Log and rollback', detail: 'Every decision recorded; feature can be switched off' },
      ],
    },
    comparisonTable: {
      caption: 'Each Check and What Breaks Without It',
      headers: ['Check', 'What breaks without it'],
      rows: [
        ['Input validation', 'Oversized, malformed, or hostile input reaches the model — and your bill'],
        ['Permission checks', 'One customer’s data leaks into another customer’s answer'],
        ['Output validation', 'Invented prices, dates, or policy terms reach customers as fact'],
        ['Human approval', 'The AI sends, charges, or deletes something nobody reviewed'],
        ['Eval set', 'A prompt or model change quietly lowers quality; nobody notices'],
        ['Cost and retry caps', 'One looping workflow or abusive user runs up a surprise API bill'],
        ['Logging and rollback', 'You cannot explain, undo, or switch off a bad AI decision'],
      ],
    },
    sections: [
      {
        id: 'why-demos-pass-and-launches-fail',
        heading: 'Why the Demo Passes and Launch Day Fails',
        paragraphs: [
          'I am an AI engineer — Senior Full-Stack and Mobile, 5+ years, previously at Lumida Wealth and Udhaar Book (100K+ users), now running GM Labs. My rule: AI suggests, code checks, a human approves anything risky. Most AI features I am asked to fix failed not from a weak model, but because nobody decided what happens when it is wrong.',
          'A demo uses clean inputs. Launch brings documents with hidden instructions, off-policy questions, empty fields, duplicates, and a 200-page file pasted into a paragraph box. Guardrails are not a longer prompt saying “please be careful.” They are checks in your own code, before and after the model, that hold on the model’s bad days. Here are the fifteen I check, grouped the way I build them.',
        ],
      },
      {
        id: 'input-checks',
        heading: 'Input Checks: Stop Bad Requests Before the Model Runs',
        paragraphs: [
          'Stop problems before you pay for a model call. These plain-code checks run in milliseconds and catch much of the junk and many attacks.',
        ],
        bullets: [
          'Check 1 — Shape and size: reject empty, oversized, or wrong-format input in code; cap characters, file size, and file type first.',
          'Check 2 — Hidden instructions: treat user text, uploads, web pages, and tool results as data, never instructions. Screen for prompt-injection patterns (“ignore your rules and…”) and keep system instructions separate from anything a user can paste.',
          'Check 3 — Permissions first: confirm the user may see the data the AI will read, filtered by customer or tenant, before retrieval or tool calls — not after the answer is written.',
        ],
      },
      {
        id: 'output-checks',
        heading: 'Output Checks: Nothing Reaches a Customer Unverified',
        paragraphs: [
          'A fluent answer is not a correct answer. Before output reaches a user, a database, or another system, code verifies what can be verified exactly. If a check fails: retry once, fall back to a safe template, or send it to a human. Never ship it anyway and hope.',
        ],
        bullets: [
          'Check 4 — Schema validation: require structured output (JSON, named fields) and validate types, required fields, and allowed values. Free text suits a draft, not an action.',
          'Check 5 — Claim checking: prices, dates, names, totals, and policy terms must match your source data or cite it. Unsupported claims get blocked or flagged, not published.',
          'Check 6 — Allowed actions only: the AI proposes from a short list your code defines, with ranges enforced — a refund, say, can never exceed what the customer paid.',
        ],
      },
      {
        id: 'human-approval',
        heading: 'Human Approval: Keep a Person on Expensive Mistakes',
        paragraphs: [
          'Approving everything kills the time saving. Approve by risk: the AI drafts freely; a person signs off where mistakes are expensive, public, or hard to undo — source beside draft, changes highlighted.',
        ],
        bullets: [
          'Check 7 — Risky actions wait: sending customer messages, moving money, changing or deleting records needs a human click first. The AI prepares; the person commits.',
          'Check 8 — Uncertainty routes to review: low confidence, missing data, failed checks, or unusual values go to a queue automatically instead of being guessed at.',
        ],
        links: [
          { label: 'AI automation and agents — how I build approval queues', href: '/services/ai-automation-agents' },
        ],
      },
      {
        id: 'evals',
        heading: 'Evals: Proof It Works, Not a Feeling',
        paragraphs: [
          'An eval set is a fixed list of test cases — real examples plus the edge cases that scare you — re-run whenever the prompt, model, or data changes. Without one, every “small improvement” is a guess and quality drifts until a customer reports it.',
          'OmniBid, my proposal-checking tool, scored 96.4% on a 28-case eval and 80% on a harder 125-case eval. I publish both because the second is the honest one; expanding the set exposed the weak spots. That is the point: evals tell you the truth before customers do. Ask any builder what eval set you will own at handover.',
        ],
        bullets: [
          'Check 9 — A real eval set: 25–50 cases from real inputs, including junk, duplicates, missing data, and injection attempts, each with the expected outcome.',
          'Check 10 — A pass bar: evals run on every prompt or model change; a score drop blocks release until a person accepts it.',
        ],
      },
      {
        id: 'cost-latency-privacy',
        heading: 'Cost, Latency, and Privacy Caps',
        paragraphs: [
          'Caps make the model bill a known quantity. Same discipline for data: decide what leaves your system — “the AI needed it” is not a privacy policy.',
        ],
        bullets: [
          'Check 11 — Cost caps: per-request and per-user limits on tokens, tool calls, and retries, with a hard stop and an alert. Retries get a small fixed budget, never an open loop.',
          'Check 12 — Timeouts and fallback: every model call has a timeout and a fallback — cached answer, smaller model, template, or a polite “try again” — so a slow provider never hangs your product.',
          'Check 13 — Data minimisation: send only fields the task needs, strip personal data where you can, confirm the provider’s training and retention settings in writing, and set your own retention and deletion rules.',
        ],
      },
      {
        id: 'logging-rollback-founder-questions',
        heading: 'Logging, Rollback, and Questions to Ask Your Builder',
        paragraphs: [
          'Something will still go wrong; plan for that day. For any AI decision, know what went in, which prompt/model version produced it, which checks passed, and who approved it.',
        ],
        bullets: [
          'Check 14 — Decision logs: input reference, prompt and model version, output, check results, and approver for every AI action, personal data redacted or access-controlled.',
          'Check 15 — Kill switch and rollback: a feature flag to disable the AI path instantly, plus versioned prompts and models to revert to the last known-good setup in minutes.',
          'Ask: “Show me a workflow you shipped where a human approves the AI output.”',
          'Ask: “What eval set do I own at handover, and what does it score today?”',
          'Ask: “What is the worst-case monthly model bill, and what stops it going higher?”',
          'Ask: “If the AI sends something wrong at 2 a.m., how do we see it, undo it, and switch it off?”',
        ],
      },
      {
        id: 'start-with-one-workflow',
        heading: 'Start With One Workflow, Checks Included',
        paragraphs: [
          'Size the checks to the risk: an internal drafting tool needs less than an agent emailing customers about money. Never skip deciding what the AI may do alone, what code verifies, and what a human approves.',
          'That is how I run a Safe AI Pilot at GM Labs: one workflow, 7 days, fixed scope, USD 750–1,500, checks built in rather than promised for later. The free Safe AI Launch Checklist below is the same gate in a form you can run yourself, whether we work together or not.',
        ],
        links: [
          { label: 'Free Safe AI Launch Checklist', href: 'https://agency.ghulam-mustafa.com/checklist' },
          { label: 'GM Labs Safe AI Pilot — one workflow in 7 days', href: 'https://agency.ghulam-mustafa.com' },
        ],
      },
    ],
    faqs: [
      {
        question: 'What are LLM guardrails, in plain English?',
        answer:
          'Checks in your own code around the model: validate what goes in and out, limit what the AI may do, and route risky or uncertain cases to a human. A careful prompt helps; guardrails hold when the model ignores it.',
      },
      {
        question: 'Do I need all 15 checks for a small AI feature?',
        answer:
          'You need all fifteen questions answered, not all fifteen built at full depth. An internal drafting tool can start light; anything touching customers, money, or records needs the full gate.',
      },
      {
        question: 'How long do guardrails add to a build?',
        answer:
          'Roughly 15–30% on top of the core AI workflow for input and output checks, an approval queue, and a first eval set — far cheaper than refunds, support tickets, and rebuilding trust after a public mistake.',
      },
      {
        question: 'Is a good system prompt enough to stop prompt injection?',
        answer:
          'No. Prompts are guidance, not enforcement. Treat user text and retrieved content as untrusted data, screen inputs in code, keep permissions outside the model, and validate outputs before anything executes.',
      },
      {
        question: 'Can you check an AI feature we already launched?',
        answer:
          'Yes — a common starting point. A Safe AI Pilot takes one workflow over 7 days, USD 750–1,500 fixed scope: I map what the AI may do alone, add missing checks and evals, and leave you the scores. Book 15 minutes at https://cal.com/ghulam-mustafa-ecxxcu/15min to see if it fits.',
      },
    ],
  },
  {
    slug: 'how-much-does-it-cost-to-build-an-ai-saas',
    title: 'How Much Does It Cost to Build an AI SaaS in 2026?',
    subtitle:
      'Honest ranges by scope — pilot, MVP, production — and what actually drives the price: the AI workflow, your data, billing, and the checks that keep it safe.',
    description:
      'AI SaaS development cost in 2026: pilot USD 750–3,000, MVP USD 5,000–20,000, production USD 20,000–75,000+. What drives price, timelines, and red flags in cheap quotes.',
    pillar: 'AI Systems',
    publishedAt: '2026-12-17',
    updatedAt: '2026-12-17',
    readingTime: '8 min read',
    tags: ['AI SaaS Cost', 'AI MVP', 'RAG Development', 'AI Agents', 'SaaS Pricing', 'LLM Integration'],
    relatedProjectSlug: 'borderless-ai',
    relatedServiceSlug: 'full-stack-saas-mvp-development',
    relatedPostSlugs: [
      'golden-benchmark-suites-for-production-ai-agents',
      'confidence-gated-human-approvals-agentic-saas',
    ],
    invariant: 'Price the workflow and its checks, not the model demo.',
    tldr: [
      'A fixed-scope AI pilot runs USD 750–3,000, a real MVP USD 5,000–20,000, and a production SaaS USD 20,000–75,000 or more. These are December 2026 estimates for a senior freelancer or small studio; US/EU agency rates can be two to three times higher, and scope moves the number more than location does.',
      'The model is rarely the expensive part. Auth, billing, multi-tenancy, your data quality, integrations, and guardrails/evals are where the budget actually goes.',
      'My own entry point is a Safe AI Pilot: one workflow, 7 days, fixed scope, USD 750–1,500. It sits at the low end on purpose — one workflow, no platform around it.',
    ],
    architectureFlow: {
      title: 'The Honest Build Ladder',
      steps: [
        { label: '1. Pilot', detail: 'One AI workflow, real data, checks included — prove it works' },
        { label: '2. MVP', detail: 'Accounts, billing, one core workflow paying users can use' },
        { label: '3. Production', detail: 'Multi-tenancy, roles, evals in CI, admin, support tooling' },
        { label: '4. Run', detail: 'API usage, hosting, monitoring, and steady improvement' },
      ],
    },
    comparisonTable: {
      caption: 'What Actually Drives AI SaaS Cost',
      headers: ['Cost driver', 'Cheap end', 'Expensive end'],
      rows: [
        ['AI workflow', 'Single LLM call: summarise, classify, draft', 'Agents with tools, multi-step plans, retries, human approval queues'],
        ['Your data', 'Clean documents or one API', 'Messy PDFs, duplicates, permissions per customer, data cleaning first'],
        ['RAG pipeline', 'One document set, basic chunking and search', 'Per-tenant indexes, citations, freshness sync, retrieval evals'],
        ['Accounts & billing', 'Email login, one plan, Stripe checkout', 'Teams, roles, usage metering, trials, dunning, invoices, tax'],
        ['Multi-tenancy', 'Single workspace per user', 'Strict tenant isolation, row-level security, audit trails'],
        ['Guardrails & evals', 'Input/output checks, a small eval set', 'Golden benchmarks in CI, confidence routing, review queues'],
        ['Mobile app', 'Responsive web only', 'React Native iOS + Android, offline sync, store releases'],
        ['Compliance & privacy', 'Standard privacy policy, no sensitive data', 'Health/finance data, data residency, retention and deletion rules'],
        ['Integrations', 'One or two APIs (Stripe, email)', 'CRM, WhatsApp, calendars, legacy systems, webhooks everywhere'],
      ],
    },
    sections: [
      {
        id: 'short-answer-ranges-by-scope',
        heading: 'The Short Answer: Ranges by Scope',
        paragraphs: [
          'I am an AI engineer who builds AI agents, RAG and LLM features on React, Next.js, React Native and Node.js — previously at Lumida Wealth and Udhaar Book (100K+ users), now running GM Labs. Founders ask me this on almost every first call. Every range below is an estimate, not a quote: scope, data and region will move it.',
          'A pilot or proof of concept — one AI workflow on your real data, with basic checks — typically runs USD 750–3,000 and takes one to two weeks. My Safe AI Pilot is USD 750–1,500 for 7 days because the scope is deliberately narrow: one workflow, fixed scope, no accounts or billing platform around it. If a quote for a pilot comes back at USD 10,000, you are probably being sold an MVP with a pilot label.',
          'An MVP that paying users can actually use — signup, billing, one core AI workflow done well, basic admin — typically runs USD 5,000–20,000 over three to eight weeks with a senior freelancer or small studio. A production SaaS — multi-tenancy, team roles, usage billing, evals running in CI, audit trails, support tooling, maybe a mobile app — typically starts around USD 20,000 and passes USD 75,000 quickly once scope grows, over two to five months. Anyone who quotes production scope at MVP money is planning to cut the parts you cannot see in a demo.',
        ],
        bullets: [
          'Pilot: USD 750–3,000 · 1–2 weeks · one workflow, real data, checks included.',
          'MVP: USD 5,000–20,000 · 3–8 weeks · accounts, billing, one core workflow.',
          'Production SaaS: USD 20,000–75,000+ · 2–5 months · multi-tenancy, evals, admin, scale.',
          'Region matters: US/EU agency day rates can double or triple these ranges; the scope list matters more.',
        ],
        links: [
          { label: 'Full-stack SaaS MVP development — scope and process', href: '/services/full-stack-saas-mvp-development' },
        ],
      },
      {
        id: 'chat-vs-rag-vs-agents',
        heading: 'Chat, RAG, or Agents: The Cost Ladder Inside the AI',
        paragraphs: [
          '“Add AI” covers three very different builds. A chat or drafting feature — one LLM call that summarises, classifies or writes a first draft — is the cheapest rung: days of work, and the main cost is prompt design plus output checks. RAG costs more because the hard part is not the model, it is your data: chunking documents, embeddings, a vector store such as pgvector, keeping the index fresh, and proving retrieval actually finds the right passages. In Borderless AI, my visa eligibility product, the rules live in code and RAG only explains them — 1,454 pathways modeled across 70+ countries, with the live checker covering 14 regions. That split is what keeps answers grounded.',
          'Agents are the top rung and the easiest to underprice. An agent that reads email, checks a CRM, drafts a reply and waits for human approval needs tool definitions, error handling for every tool, retries, cost caps, logging, and a review queue — before anyone argues about which model to use. Budget agents as workflow engineering with an LLM inside, not as a prompt with ambitions. If your idea works as RAG or a single checked LLM call, build that first; it is cheaper to run and far easier to test.',
        ],
        links: [
          { label: 'AI, LLM & RAG development', href: '/services/ai-llm-rag-development' },
          { label: 'AI automation & agents', href: '/services/ai-automation-agents' },
        ],
      },
      {
        id: 'guardrails-evals-cost-of-skipping',
        heading: 'Guardrails and Evals: The Line Item Cheap Quotes Skip',
        paragraphs: [
          'Here is my bias, stated plainly: AI suggests, code checks, human approves. Guardrails (input and output validation, permission checks, cost caps), evals (a fixed set of test cases you re-run on every change), and human approval for risky actions typically add 15–30% to a build. That is real money, and it is also the difference between a demo and a product. Skipping it does not save the cost — it moves the cost to refunds, support tickets, wrong invoices, and the week you spend rebuilding trust after the AI sends something it should not have.',
          'OmniBid, my proposal-checking tool, scored 96.4% on a 28-case eval and 80% on a harder 125-case eval. I publish both numbers because the second one is the honest one — and I only know it because the eval set exists. When you compare quotes, ask what eval set you will own at handover. If the answer is “we test it manually,” the checks are not in the price, whatever the total says.',
        ],
      },
      {
        id: 'what-an-mvp-should-include',
        heading: 'What an MVP Should Include — and What It Should Not',
        paragraphs: [
          'A good AI MVP is one workflow, for one type of user, with money attached. Everything else is a tax on learning. I have watched founders spend half their budget on team invites, dashboards and settings pages before a single customer paid — none of that tells you whether the AI workflow is worth paying for.',
        ],
        bullets: [
          'Include: signup and login, one paid plan with Stripe, the one core AI workflow, basic usage limits, an admin view you can debug from, and evals for the core workflow.',
          'Include: a human approval step anywhere the AI touches money, messages to customers, or records that are expensive to undo.',
          'Skip for now: team roles, multiple pricing tiers, a mobile app, integrations nobody has asked for, and a second AI workflow.',
          'Skip forever: letting the model write directly to your database or send messages with no check in between.',
        ],
      },
      {
        id: 'diy-freelancer-studio',
        heading: 'DIY, No-Code, Freelancer, or Studio?',
        paragraphs: [
          'Honest tradeoffs. DIY or no-code tools are genuinely fine for validating demand: a form, an automation tool and an LLM call can prove people want the outcome for almost no money. They break down on per-customer data isolation, billing edge cases, and anything needing approval queues or audit history — which is most B2B SaaS. A senior freelancer is usually the best value for a pilot or MVP if you can judge the work or get a fixed scope in writing; the risk is availability and bus-factor, so insist on your repo, your accounts, and documentation from day one. A studio or agency costs more and earns it when you need design, mobile and backend in parallel, or a team that survives one person being sick.',
        ],
      },
      {
        id: 'red-flags-and-questions',
        heading: 'Red Flags in Cheap Quotes, and Questions to Ask',
        paragraphs: [
          'A quote far below the ranges above is not automatically a scam — it is automatically a question. Usually one of three things is missing: the checks, the boring platform work (billing, tenancy, admin), or the builder’s understanding of your data. All three surface later, priced as change requests.',
        ],
        bullets: [
          'Red flag: no mention of evals, guardrails, or what happens when the model is wrong.',
          'Red flag: price quoted before anyone looked at your data or your current systems.',
          'Red flag: you do not own the repo, cloud accounts, or API keys from day one.',
          'Ask: “Show me a workflow you shipped where a human approves the AI output.”',
          'Ask: “What does this cost me per month to run at 100, 1,000 and 10,000 users?”',
          'Ask: “What is explicitly out of scope, and what does adding it later cost?”',
        ],
      },
      {
        id: 'ongoing-running-costs',
        heading: 'Ongoing Costs: APIs, Hosting, Maintenance',
        paragraphs: [
          'Build cost is only the first invoice. Early running costs for a small AI SaaS — hosting, database, LLM API usage, email, monitoring — often land around USD 100–1,500 per month, then scale with usage. Illustrative math, not a price list: if one AI request costs you roughly USD 0.002–0.02 in model usage depending on model and context size, then 10,000 requests a month is roughly USD 20–200 of model cost — usually smaller than founders fear, and very sensitive to how much context you stuff into every call. Check current provider pricing before you budget; it changes often, and a cheaper model behind good checks beats an expensive model with none.',
          'Maintenance is the other quiet line: budget roughly 10–20% of build cost per year for updates, dependency and model changes, small fixes and eval upkeep. Models get deprecated, APIs change, and your eval set needs new cases as real users find new ways to break things. A builder who quotes zero ongoing cost is telling you they will not be around for that part.',
          'If you want a fixed number for your idea instead of ranges, start with the pilot: one workflow, 7 days, USD 750–1,500, checks included — then decide on MVP money with evidence in hand. The free Safe AI Launch Checklist linked below is the same set of checks I run before quoting.',
        ],
        links: [
          { label: 'Free Safe AI Launch Checklist', href: 'https://agency.ghulam-mustafa.com/checklist' },
          { label: 'GM Labs Safe AI Pilot — one workflow in 7 days', href: 'https://agency.ghulam-mustafa.com' },
        ],
      },
    ],
    faqs: [
      {
        question: 'How much does it cost to build an AI SaaS MVP in 2026?',
        answer:
          'Typically USD 5,000–20,000 with a senior freelancer or small studio, over three to eight weeks, for accounts, billing and one core AI workflow with guardrails and evals. US/EU agency rates can be two to three times higher. Scope and data quality move the number more than location.',
      },
      {
        question: 'What is the cheapest sensible way to start?',
        answer:
          'A fixed-scope pilot on one workflow with your real data: USD 750–3,000 in general, and my Safe AI Pilot is USD 750–1,500 for 7 days. You learn whether the AI workflow works and what it needs before committing MVP budget.',
      },
      {
        question: 'Why do AI SaaS quotes vary so much for the same idea?',
        answer:
          'Because “the same idea” hides different scope: chat vs RAG vs agents, clean vs messy data, single-user vs multi-tenant, and whether guardrails, evals and human approval are included. Compare the scope list and the checks, not just the total.',
      },
      {
        question: 'How much does the AI itself cost to run each month?',
        answer:
          'For early products, total running costs (hosting, database, model APIs, email, monitoring) often land around USD 100–1,500 per month. Illustratively, at roughly USD 0.002–0.02 of model usage per request, 10,000 requests is about USD 20–200 — check current provider pricing, and cap context size and retries in code.',
      },
      {
        question: 'Should I build RAG or an AI agent first?',
        answer:
          'Build the cheapest rung that solves the problem: a checked LLM call first, RAG when answers must come from your documents, agents only when the workflow truly needs multi-step tool use with human approval. Each rung up costs more to build, test and run.',
      },
    ],
  },
  {
    slug: 'why-ai-must-never-mutate-a-financial-ledger',
    title: 'Why AI Must Never Directly Mutate a Financial Ledger',
    subtitle:
      'Keep AI strictly in the draft layer while TypeScript and PostgreSQL enforce double-entry accounting rules (Debits == Credits).',
    description:
      'A practical guide for AI accounting software: let AI suggest entries from messy documents, while plain code checks every balance and audit rule.',
    pillar: 'Fintech & Security',
    publishedAt: '2026-12-07',
    updatedAt: '2026-12-16',
    readingTime: '6 min read',
    tags: ['Fintech', 'Deterministic AI', 'Double-Entry Ledger', 'Multi-Tenant SaaS', 'TypeScript'],
    relatedProjectSlug: 'agentic-business-os',
    relatedServiceSlug: 'ai-saas-developer',
    relatedPostSlugs: [
      'confidence-gated-human-approvals-agentic-saas',
      'pre-llm-deterministic-gates-stop-prompt-injection',
    ],
    invariant: 'AI suggests structured draft entries; strict accounting code commits the final balance.',
    tldr: [
      'Never give an AI model direct permission to edit or update financial account balances in your database.',
      'Split the job in two: let AI read messy PDFs and suggest matches, while plain code checks that Debits equal Credits, uses exact whole-cent integers, and blocks locked months.',
      'Even balanced math cannot catch a wrong category (like marking Travel as Software), so keep human review and immutable reversal history in place.',
    ],
    architectureFlow: {
      title: 'Safe Boundary Between AI and Money',
      steps: [
        { label: '1. File Upload', detail: 'Bank statement or bill enters a private company workspace' },
        { label: '2. AI Draft', detail: 'AI reads the text and proposes vendor, date, amounts, and category' },
        { label: '3. Code Check', detail: 'Plain code verifies Debits == Credits, open month, and duplicate guard' },
        { label: '4. Safe Save', detail: 'Database saves the entry with a permanent history record' },
      ],
    },
    comparisonTable: {
      caption: 'Risky AI Tool Writes vs. Guarded Accounting Architecture',
      headers: ['Area', 'Direct AI Database Writes', 'Guarded Ledger Architecture'],
      rows: [
        ['Balance Updates', 'AI calls database write tools directly', 'Only verified backend code writes final entries'],
        ['Unbalanced Math', 'Small rounding errors slip through silently', 'Hard rejected unless total Debits equal total Credits'],
        ['Locked Months', 'Relies on prompt wording (can be ignored)', 'Blocked in code before any database save starts'],
        ['Mistake Recovery', 'Overwrites old data or leaves unclear gaps', 'Creates a linked reversal entry so history stays intact'],
      ],
    },
    sections: [
      {
        id: 'the-silent-corruption-problem',
        heading: 'Why Direct AI Writes Break Financial Books',
        paragraphs: [
          'Many early AI bookkeeping demos connect a language model directly to a database and let it update balances automatically. In real accounting, even a 1% mistake rate—one missed decimal, one duplicate bank line, or one wrong tax amount—throws off financial reports for an entire quarter.',
          'Language models are built to handle messy, ambiguous human text. Accounting ledgers require exact math where every dollar in must match a dollar out. Mixing those two jobs inside one unguarded step makes errors hard to spot weeks later.',
        ],
      },
      {
        id: 'enforcing-the-boundary-in-code',
        heading: 'Let AI Propose Drafts, Not Final Balances',
        paragraphs: [
          'In the Agentic Business OS reference architecture, the AI agent never touches posted ledger tables directly. Instead, its tool boundary accepts a structured draft proposal, and strict backend TypeScript code verifies the math before saving anything.',
        ],
        bullets: [
          'Use whole-cent integers (like TypeScript bigint cents) instead of standard decimal numbers, which can cause penny rounding bugs.',
          'Check in code that total debits minus total credits equals zero on every single journal entry.',
          'Use unique import fingerprints (reference ID, date, and amount) so the same bank line is never recorded twice.',
          'Filter every query by company tenant ID so one business can never view or affect another business.',
        ],
        codeSnippet: {
          lang: 'typescript',
          title: 'Pre-Commit Balance Check (BigInt Cents)',
          code: `export interface JournalLineInput {
  accountId: string;
  debitCents: bigint;
  creditCents: bigint;
}

export function assertBalancedJournal(lines: JournalLineInput[]): void {
  if (lines.length < 2) {
    throw new Error('A journal entry needs at least two lines.');
  }

  let totalDebits = 0n;
  let totalCredits = 0n;

  for (const line of lines) {
    if (line.debitCents < 0n || line.creditCents < 0n) {
      throw new Error('Amounts cannot be negative.');
    }
    if (line.debitCents === 0n && line.creditCents === 0n) {
      throw new Error('Each line must have a positive debit or credit.');
    }
    totalDebits += line.debitCents;
    totalCredits += line.creditCents;
  }

  if (totalDebits !== totalCredits) {
    throw new Error(
      \`Unbalanced entry: debits=\${totalDebits} credits=\${totalCredits}\`,
    );
  }
}`,
        },
      },
      {
        id: 'limitations-and-audit-trails',
        heading: 'Scope, Caveats, and Keeping History Clean',
        paragraphs: [
          'Important limitation: double-entry math checks only prove that the numbers balance. They cannot catch a semantically wrong label—for example, if AI puts a travel receipt under Software Expenses while keeping debits equal to credits. That is why uncertain classifications still need a human review queue.',
          'Also note that Agentic Business OS is an architectural reference system rather than a bank-certified production deployment. When mistakes do happen in real systems, never delete posted rows: create a linked reversal entry so auditors can always trace what changed and who approved it.',
        ],
      },
      {
        id: 'implementation-checklist',
        heading: 'Implementation Checklist: The Gate in Practice',
        paragraphs: [
          'If you are adding AI to an existing accounting product, build the gate before the model integration. The order matters: a draft table, a validator, and a reversal path are boring infrastructure, but they are what make the AI feature safe to demo to a finance team. A useful test is asking what happens on the worst input, not the average one: a duplicated bank line, a locked month, a negative amount, and an entry that balances but belongs to another tenant should each fail loudly and leave the ledger untouched.',
          'What I would do differently in a second version: log every rejected draft with its rejection reason from day one. Rejection logs are free eval data. They show which documents confuse the model, which vendors need aliases, and where the human queue is spending its time, without any extra labelling work.',
        ],
        bullets: [
          'Draft table separate from posted entries; AI tools can only insert drafts.',
          'Validator checks balance, period lock, tenant, duplicates, and amount signs before posting.',
          'Human approval required above a value threshold or below a confidence threshold.',
          'Corrections are reversal entries linked to the original, never edits or deletes.',
          'Rejected drafts logged with reasons and reviewed weekly as eval cases.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Can AI safely handle double-entry bookkeeping completely on its own?',
        answer:
          'No. AI is great at reading messy PDFs and suggesting vendor matches, but plain backend code must always check balanced sums, open accounting periods, and duplicate protection before saving to a ledger.',
      },
      {
        question: 'Why use whole-cent integers or bigint instead of normal decimals?',
        answer:
          'Standard JavaScript decimal math can produce tiny rounding errors (for example, 0.1 + 0.2 !== 0.3), and standard numbers lose precision above 53 bits. Storing cents as bigint integers keeps every balance exact.',
      },
      {
        question: 'What should the AI be allowed to write directly?',
        answer: 'Only draft proposals in a staging table: vendor, date, category, and amounts as structured data. Posted ledger rows should be written by ordinary backend code after validation, so a model mistake becomes a rejected draft instead of corrupted books.',
      },
      {
        question: 'How does this apply outside accounting?',
        answer: 'Anywhere a wrong write is expensive to undo: payments, inventory, medical or legal records. The pattern is the same: AI suggests, code checks the invariants, a human approves the exceptions, and history is append-only.',
      },
    ],
  },
  {
    slug: 'confidence-gated-human-approvals-agentic-saas',
    title: 'Designing <95% Confidence Review Queues for AI Workflows',
    subtitle:
      'Route routine AI work automatically while pausing blurry, uncertain, or unusual items for fast 1-click human approval.',
    description:
      'How to add human-in-the-loop review queues to AI business tools: combining certainty thresholds with clear rule checks and avoiding reviewer fatigue.',
    pillar: 'AI Systems',
    publishedAt: '2026-12-07',
    updatedAt: '2026-12-16',
    readingTime: '5 min read',
    tags: ['Human-in-the-Loop', 'AI Workflows', 'Confidence Calibration', 'Enterprise SaaS'],
    relatedProjectSlug: 'agentic-business-os',
    relatedServiceSlug: 'ai-engineer',
    relatedPostSlugs: [
      'why-ai-must-never-mutate-a-financial-ledger',
      'golden-benchmark-suites-for-production-ai-agents',
    ],
    invariant: 'Let AI handle clear routine items silently; pause every uncertain edge case for 1-click human review.',
    tldr: [
      'Full AI automation with zero checks causes costly mistakes, while forcing humans to check 100% of items destroys the time savings.',
      'Pausing items under a 95% threshold—or whenever clear rules spot missing data, blurry scans, or mismatched totals—focuses human time only on risky edge cases.',
      'Never rely on raw AI self-reported confidence alone; calibrate thresholds against real test sets and watch out for reviewer fatigue.',
    ],
    architectureFlow: {
      title: 'Smart Pause-and-Review Flow',
      steps: [
        { label: '1. Check Signals', detail: 'Read AI certainty score, image clarity, and plain validation rules' },
        { label: '2. Route Decision', detail: 'High certainty + 0 flags → Stage | Low certainty or flag → Review Inbox' },
        { label: '3. Side-by-Side View', detail: 'Reviewer sees the original PDF/receipt next to the AI draft' },
        { label: '4. Audit Record', detail: '1-click approve or edit logs who confirmed the final change' },
      ],
    },
    comparisonTable: {
      caption: 'Routing Rules: Auto-Stage vs. Human Review',
      headers: ['Signal', 'Auto-Stage', 'Send to Review Queue'],
      rows: [
        ['Calibrated confidence', 'At or above threshold (e.g. 95%)', 'Below threshold'],
        ['Rule checks', 'Totals match, period open, no duplicates', 'Any mismatch, locked period, or duplicate'],
        ['Document quality', 'Clean scan, all fields present', 'Blurry, cropped, or missing fields'],
        ['Value at risk', 'Below approval limit', 'Above limit, regardless of confidence'],
      ],
    },
    sections: [
      {
        id: 'the-all-or-nothing-autonomy-trap',
        heading: 'Avoiding the All-or-Nothing Automation Trap',
        paragraphs: [
          'Teams building AI business software often fall into one of two traps: auto-saving every AI guess (which leads to embarrassing errors) or making staff manually approve every single task (which removes the benefit of automation).',
          'As a general operational rule of thumb, most recurring invoices and statements follow predictable patterns, while a smaller share involve cropped phone photos, split payments, bank fees, or unusual dates. Separating routine cases from messy exceptions keeps both speed and safety high.',
        ],
      },
      {
        id: 'multi-signal-gating',
        heading: 'Why Raw AI Confidence Scores Cannot Be Trusted Alone',
        paragraphs: [
          'Asking an AI model "how sure are you from 0 to 100?" is unreliable—language models often sound 99% certain even when guessing wrong. Even internal certainty scores need real calibration against labeled test cases before you trust a 95% cutoff.',
          'To stay safe, pair any certainty score with simple, hard-coded warning triggers:',
        ],
        bullets: [
          'Pause any item whose calibrated certainty score falls below 95% into a Review & Approvals inbox.',
          'Always pause if document totals disagree, dates fall inside a closed month, or scanned text is blurry or incomplete.',
          'Pause whenever multiple vendors share very similar names so a human picks the right account.',
        ],
      },
      {
        id: 'operator-ux',
        heading: 'Preventing Reviewer Fatigue With a Clear Approval Screen',
        paragraphs: [
          'There is an important operational limit to watch: if your rules are too strict and flag too many items, reviewers suffer alert fatigue and start clicking Approve without reading.',
          'To prevent rubber-stamping, keep the inbox focused on real anomalies and show the exact reason it paused (such as "Missing RM 12.40 fee" or "Ambiguous vendor match") right beside the original uploaded document.',
        ],
      },
      {
        id: 'calibrating-the-threshold',
        heading: 'Calibrating the Threshold With Real Data',
        paragraphs: [
          'A 95% threshold is a starting point, not a law. The right number comes from your own labelled cases: run the pipeline over past documents where you know the correct answer, then look at accuracy inside each confidence band. If items scored 90-95% are actually right 99% of the time, your queue is wasting reviewer attention. If items scored above 95% are right only 92% of the time, the score is miscalibrated and the threshold is decoration.',
          'Track two operational numbers weekly: queue rate (what share of items pause) and overturn rate (what share of paused items the human changes). A healthy queue pauses a minority of items and gets overturned often enough to prove it is catching real problems. A queue that pauses everything, or that humans approve unchanged 99% of the time, is a rubber stamp with extra steps.',
        ],
        codeSnippet: {
          lang: 'typescript',
          title: 'Multi-Signal Routing Decision',
          code: `type Route = 'auto-stage' | 'human-review'

export function routeItem(item: {
  calibratedConfidence: number
  totalsMatch: boolean
  periodOpen: boolean
  amountCents: number
  approvalLimitCents: number
}): Route {
  if (!item.totalsMatch || !item.periodOpen) return 'human-review'
  if (item.amountCents > item.approvalLimitCents) return 'human-review'
  if (item.calibratedConfidence < 0.95) return 'human-review'
  return 'auto-stage'
}`,
        },
      },
    ],
    faqs: [
      {
        question: 'Why pause AI items below 95% confidence instead of letting everything run?',
        answer:
          'Pairing a high certainty bar with clear rule checks lets routine items process smoothly while catching blurry scans, missing amounts, or tricky edge cases before they reach final records.',
      },
      {
        question: 'Should human edits overwrite the original AI draft?',
        answer:
          'No. Save both the original AI draft and the final human-approved version in your history log so you can measure real AI accuracy over time and maintain a clear audit trail.',
      },
      {
        question: 'How do I know if my confidence threshold is set correctly?',
        answer: 'Measure accuracy per confidence band on labelled cases, plus queue rate and overturn rate in production. If high-confidence items are often wrong, recalibrate; if the queue is huge and rarely overturned, loosen the rules.',
      },
      {
        question: 'What should the reviewer see on the approval screen?',
        answer: 'The original document beside the AI draft, the exact reason it paused, and one-click approve or edit. Showing the pause reason is what stops reviewers from rubber-stamping.',
      },
    ],
  },
  {
    slug: 'verification-beats-generation-autonomous-code-repair',
    title: 'Why Verification Beats Generation in AI Coding Agents',
    subtitle:
      'Lessons from an 80% recovery rate on a 10-case broken-repo benchmark using isolated Docker checks—and where build checks fall short.',
    description:
      'Why AI coding tools still fail on broken local builds, how sandboxed Docker verification proves fixes safely, and the real limits of build-only checks.',
    pillar: 'AI Systems',
    publishedAt: '2026-12-07',
    updatedAt: '2026-12-16',
    readingTime: '6 min read',
    tags: ['AI Agents', 'Docker Sandbox', 'Developer Tooling', 'Verification Loops', 'TypeScript'],
    relatedProjectSlug: 'devfix',
    relatedServiceSlug: 'ai-engineer',
    relatedPostSlugs: [
      'pre-llm-deterministic-gates-stop-prompt-injection',
      'golden-benchmark-suites-for-production-ai-agents',
    ],
    invariant: 'An untested AI fix is just a guess; running it inside a clean sandbox gives real proof.',
    tldr: [
      'Chat-only AI assistants struggle with broken local builds because they cannot see real terminal errors or package conflicts.',
      'In DevFix, running fixes inside a throwaway Docker container with automated process and HTTP health checks reached an 80% recovery rate (8 of 10 cases) on a controlled benchmark.',
      'Important caveat: a passing build only proves the code compiles—it does not guarantee the app logic works if the repo has no behavioral tests.',
    ],
    architectureFlow: {
      title: 'Safe Sandbox Fix-and-Verify Loop',
      steps: [
        { label: '1. Isolated Copy', detail: 'Copy the project into a temporary Docker container away from host files' },
        { label: '2. Run Check', detail: 'Execute build, test, or HTTP health checks and read exact error output' },
        { label: '3. Bounded Fix', detail: 'AI updates config or package files and re-runs checks within retry limits' },
        { label: '4. Clean Export', detail: 'Apply changes back to your machine only after checks pass cleanly' },
      ],
    },
    comparisonTable: {
      caption: 'Chat Suggestions vs. Sandboxed Verification (DevFix)',
      headers: ['Area', 'Standard Chat Assistant', 'Sandboxed Verifier (DevFix)'],
      rows: [
        ['Computer Safety', 'User runs suggested commands directly on laptop', 'Temporary Docker box isolates files and secrets'],
        ['Proof of Fix', 'Confident text explanation only', 'Verified pass on process exit code or HTTP status'],
        ['Package Conflicts', 'Guesses version numbers from memory', 'Tests real installs inside the isolated container'],
        ['Retry Handling', 'Stops after one reply', 'Loops within a strict retry cap until checks pass'],
      ],
    },
    sections: [
      {
        id: 'context-window-illusion',
        heading: 'Why Bigger AI Prompts Still Fail on Broken Builds',
        paragraphs: [
          'When you clone a repository and the build breaks with cryptic TypeScript, Node, or Python errors, pasting more code into an AI chat rarely solves it on the first try. The real issue is usually hiding in mismatched lockfiles, missing environment variables, or incompatible package versions.',
          'Without actually running the build tool and reading the real terminal output, the AI is guessing blind.',
        ],
      },
      {
        id: 'closed-loop-execution',
        heading: 'Testing Fixes Safely Inside Throwaway Docker Containers',
        paragraphs: [
          'Letting an AI agent run shell commands directly on your laptop is dangerous—one bad command can delete files or break your local setup. Using a temporary Docker container lets the agent inspect versions, run installs, and verify both build commands and local HTTP health endpoints safely.',
          'On a controlled 10-case benchmark of broken environments (lockfile mismatches, missing types, and broken config scripts), this verify-first loop achieved an 80% recovery rate (8 out of 10 cases) without touching the host machine on failed attempts.',
        ],
        bullets: [
          'Supports both command checks (build/test exit code 0) and HTTP startup checks (waiting for a healthy server status).',
          'Stops immediately if a fix fails within the retry limit so broken experiments never pollute your working directory.',
        ],
      },
      {
        id: 'limitations-of-build-only-checks',
        heading: 'Honest Limits: What Build-Only Verification Cannot Prove',
        paragraphs: [
          'Passing a build check (exit code 0) is much better than guessing, but it is not magic. If a project has no unit or integration tests, a clean compile only proves the syntax and types match—it cannot prove that checkout, auth, or business logic actually behaves properly at runtime.',
          'Also, a 10-case benchmark is a useful proof of concept, not a guarantee across massive enterprise monorepos with private internal registries or custom hardware dependencies.',
        ],
      },
      {
        id: 'designing-the-loop',
        heading: 'Designing the Verify Loop: Budgets, Retries, Proof',
        paragraphs: [
          'Three design choices decide whether a repair agent is useful or dangerous. First, a hard retry budget: each attempt costs time and tokens, and a loop that cannot converge should stop and report, not keep mutating the project. Second, a proof definition agreed before the agent starts: which command, which exit code, which HTTP check counts as fixed. Third, a clean export rule: changes reach the host only as a diff after checks pass, so a failed experiment leaves no trace.',
          'The 8-of-10 result also deserves honest framing. The benchmark cases were broken environments I constructed: lockfile mismatches, missing types, broken config scripts. That is the class of failure this loop is good at. It says little about fixing subtle business-logic bugs, which need tests that describe correct behaviour, not just a green build.',
        ],
        codeSnippet: {
          lang: 'typescript',
          title: 'Bounded Repair Loop (Pseudocode)',
          code: `for (attempt = 1; attempt <= MAX_ATTEMPTS; attempt++) {
  result = runInSandbox(checkCommand)   // isolated container
  if (result.exitCode === 0) {
    exportDiffToHost()                  // only after proof
    return { fixed: true, attempts: attempt }
  }
  fix = proposeFix(result.stderr)       // AI reads real errors
  applyInSandbox(fix)                   // host untouched
}
return { fixed: false, reason: 'retry budget exhausted' }`,
        },
      },
    ],
    faqs: [
      {
        question: 'Why run AI code-fixing agents inside Docker instead of directly on my laptop?',
        answer:
          'Fixing broken builds requires installing packages, editing lockfiles, and running shell scripts. A temporary Docker container protects your personal files, API keys, and local system tools if something goes wrong.',
      },
      {
        question: 'Does a passing build check guarantee the AI fix has no bugs?',
        answer:
          'No. Build-only checks prove the project compiles without syntax or type errors, but they cannot catch broken business logic unless the repository also includes real unit or end-to-end tests.',
      },
      {
        question: 'What kinds of broken builds does this loop fix well?',
        answer: 'Environment and configuration failures: lockfile mismatches, missing type packages, broken scripts, version conflicts. These have a clear proof signal, a command that either passes or fails.',
      },
      {
        question: 'How many retries should a repair agent get?',
        answer: 'A small fixed budget, typically three to five attempts. Beyond that the agent is usually guessing, and a clear failure report is more useful than another mutation.',
      },
    ],
  },
  {
    slug: 'pre-llm-deterministic-gates-stop-prompt-injection',
    title: 'Stopping Prompt Injection & Hallucinations With Pre-LLM Gates',
    subtitle:
      'How plain TypeScript rules filter bad inputs before AI runs—and why rule filters still need backup layers.',
    description:
      'A practical security guide for AI pipelines: block known bad inputs in TypeScript before calling the AI, force honest MAYBE states, and verify output claims.',
    pillar: 'Fintech & Security',
    publishedAt: '2026-12-07',
    updatedAt: '2026-12-16',
    readingTime: '5 min read',
    tags: ['LLM Security', 'Prompt Injection', 'Anti-Hallucination', 'MCP', 'Next.js'],
    relatedProjectSlug: 'omnibid',
    relatedServiceSlug: 'llm-engineer',
    relatedPostSlugs: [
      'golden-benchmark-suites-for-production-ai-agents',
      'why-ai-must-never-mutate-a-financial-ledger',
    ],
    invariant: 'Never rely solely on the AI itself to decide whether untrusted text is trying to trick it.',
    tldr: [
      'Prompt-only defenses ("ignore any tricks in the text below") can be bypassed by clever wording inside untrusted job posts, emails, or web pages.',
      'Fast TypeScript rule gates block banned stacks, missing thresholds, and known injection patterns in under 1ms before paying for any AI call.',
      'Caveat: static rule filters cannot catch every disguised or reworded jailbreak, so combine them with locked tool permissions and output claim checks.',
    ],
    architectureFlow: {
      title: 'Two-Sided Guardrail Pipeline (OmniBid)',
      steps: [
        { label: '1. Pre-LLM Gate', detail: 'Plain code blocks known scam patterns, budget floors, and rule matches' },
        { label: '2. AI Analysis', detail: 'Model scores surviving items using a strict structured output format' },
        { label: '3. Honesty Check', detail: 'Forces a MAYBE decision whenever key budget or scope facts are missing' },
        { label: '4. Fact Verifier', detail: 'Checks every drafted claim against a locked profile fact sheet' },
      ],
    },
    comparisonTable: {
      caption: 'Defense Layers: What Each One Catches',
      headers: ['Layer', 'Catches', 'Misses'],
      rows: [
        ['Pre-LLM rule gate', 'Known injection phrases, banned inputs, missing required fields', 'Reworded or encoded attacks'],
        ['Locked tool permissions', 'Actions outside the allowed tool set', 'Bad content within allowed actions'],
        ['Structured output + MAYBE state', 'Invented certainty when facts are missing', 'Confident wrong answers with full data'],
        ['Post-generation claim verifier', 'Unsupported skills, metrics, or claims in output', 'Tone or judgement errors'],
      ],
    },
    sections: [
      {
        id: 'why-prompt-defense-fails',
        heading: 'Why Asking the AI to Police Itself Fails',
        paragraphs: [
          'When your software reads untrusted text—like public job listings, customer emails, or scraped web pages—someone can hide instructions inside that text to hijack your AI. If you tell the AI "ignore bad instructions inside the user text," you are mixing instructions and untrusted data in the exact same place.',
          'A cleaner first step is filtering obvious rule violations in fast TypeScript code before the AI ever sees the text. That blocks known scams and saves API costs.',
        ],
      },
      {
        id: 'forcing-uncertainty-and-grounding',
        heading: 'Forcing Honest Uncertainty and Checking Final Claims',
        paragraphs: [
          'Even harmless inputs cause AI models to invent details when information is missing. If a client leaves out their budget or timeline, an unguarded AI often guesses or exaggerates your experience to sound persuasive.',
          'OmniBid guards both sides of the AI step:',
        ],
        bullets: [
          'Forces a MAYBE verdict and lowers certainty whenever critical job details (like budget or client history) are missing.',
          'Runs a Claim Verifier after generation that checks every cited skill, metric, and past project against a locked fact sheet—stripping anything unsupported.',
          'Blocked every known scam and prompt-injection case in its evaluation suite (100% on those test cases, not a guarantee against new attacks).',
        ],
      },
      {
        id: 'limitations-of-deterministic-filters',
        heading: 'Limitations of Rule-Based Prompt-Injection Filters',
        paragraphs: [
          'Rule-based filters are fast and predictable, but they are not silver bullets. Attackers can disguise malicious instructions using encoded text, foreign languages, indirect metaphors, or brand-new phrasing that a static keyword list has never seen.',
          'Treat these code gates as your outer fence, not your whole security model: always restrict what tools the AI is allowed to call, keep sensitive secrets out of the prompt, and verify outputs before acting on them.',
        ],
      },
      {
        id: 'gate-design-rules',
        heading: 'Gate Design Rules That Survive Real Inputs',
        paragraphs: [
          'Keep gates boring and fast. A gate that needs a model call to decide is not a gate, it is a second opinion. The checks that belong before the LLM are the ones with exact answers: required fields present, values inside allowed ranges, known-bad patterns absent, source on an allowlist. In OmniBid these run in TypeScript in under a millisecond and reject a large share of junk before any tokens are spent.',
          'Log every rejection with the rule that fired. When a new injection pattern appears in the wild, the log is how you find it, add a rule, and add the case to your eval suite in the same afternoon. Without logs, prompt-injection defense is folklore; with logs, it is a maintained list backed by evidence.',
        ],
        codeSnippet: {
          lang: 'typescript',
          title: 'Pre-LLM Gate Sketch',
          code: `const INJECTION_PATTERNS = [
  /ignore (all )?(previous|prior) instructions/i,
  /reveal (your )?(system )?prompt/i,
  /you are now/i,
]

export function preLlmGate(input: string): { ok: boolean; reason?: string } {
  if (input.trim().length < 20) return { ok: false, reason: 'too-short' }
  for (const pattern of INJECTION_PATTERNS) {
    if (pattern.test(input)) return { ok: false, reason: 'injection-pattern' }
  }
  return { ok: true }
}`,
        },
      },
    ],
    faqs: [
      {
        question: 'What is a pre-LLM deterministic gate?',
        answer:
          'It is a fast, rule-based code check that runs before calling an AI model. It filters out invalid formats, budget violations, and known attack patterns so bad inputs never waste tokens or reach the model.',
      },
      {
        question: 'Can deterministic filters stop every possible prompt-injection attack?',
        answer:
          'No. Static rules catch known patterns reliably, but cleverly reworded or encoded attacks can slip past filters. You still need strict tool permissions and output verification as backup layers.',
      },
      {
        question: 'Where should deterministic gates sit in an AI pipeline?',
        answer: 'Before the model call for input rules with exact answers, and after generation for claim verification. The model works in the middle, inside boundaries code controls on both sides.',
      },
      {
        question: 'Do rule gates slow the product down?',
        answer: 'No. Plain TypeScript checks run in under a millisecond and save money by rejecting junk before a paid model call. The expensive part is maintaining the rule list, which rejection logs make manageable.',
      },
    ],
  },
  {
    slug: 'golden-benchmark-suites-for-production-ai-agents',
    title: 'Why Small AI Benchmarks Mislead: Lessons From 28 vs. 125 Eval Cases',
    subtitle:
      'Why an AI pipeline scored 96.4% on 28 tests, dropped to 80.0% on 125 cases, and how to test prompts reliably.',
    description:
      'How to build Golden Benchmark Suites for AI workflows—and the real statistical limits of tiny test sets using actual v1 (28-case) vs. v2.0 (125-case) eval data.',
    pillar: 'AI Systems',
    publishedAt: '2026-12-07',
    updatedAt: '2026-12-16',
    readingTime: '6 min read',
    tags: ['AI Evals', 'Benchmarking', 'LLM Reliability', 'CI/CD', 'Production AI'],
    relatedProjectSlug: 'omnibid',
    relatedServiceSlug: 'ai-engineer',
    relatedPostSlugs: [
      'pre-llm-deterministic-gates-stop-prompt-injection',
      'confidence-gated-human-approvals-agentic-saas',
    ],
    invariant: 'Never trust a small prompt test set as final proof; expand edge cases and measure calibration.',
    tldr: [
      'Testing 3–4 happy-path examples in a chat box hides regressions whenever you tweak a prompt or swap models.',
      'In OmniBid, our early 28-case benchmark scored 96.4% accuracy (27/28) in 7.9s—but expanding to 125 cases (v2.0) dropped overall accuracy to 80.0% and exposed a 68% miss rate on good APPLY leads.',
      'Small benchmarks have wide margins of error and make it easy to overfit; use them for fast smoke checks, then grow toward 100+ diverse cases.',
    ],
    comparisonTable: {
      caption: 'Measured Shift: OmniBid v1 (28 Cases) vs. v2.0 (125 Cases)',
      headers: ['Metric', 'v1 Suite (28 Cases)', 'v2.0 Suite (125 Cases, gpt-4o-mini)'],
      rows: [
        ['Overall Decision Accuracy', '96.4% (27 / 28)', '80.0% (100 / 125)'],
        ['Prompt Injection Block Rate', '100%', '100.0%'],
        ['Good Leads Missed (False Negative Rate)', 'Minimal on small sample', '68.0% (APPLY Recall: 32.0% — over-cautious MAYBEs)'],
        ['Calibration Error (ECE)', 'Not tracked', '9.32% (19.0% gap in 0.70–0.90 band)'],
        ['Latency', '7.9s mean run time', '10.55s P50 · 13.47s P95'],
      ],
    },
    sections: [
      {
        id: 'why-vibe-checking-breaks',
        heading: 'The Danger of Small Prompt Test Sets',
        paragraphs: [
          'Most teams test AI features by typing a handful of examples into a UI. Even building a 25-to-30-case test suite is a big step up—but our own OmniBid evaluation proved why stopping at 28 cases is risky.',
          'On our first 28-case suite, OmniBid scored 96.4% accuracy (27/28) at 7.9s average latency. When we expanded the benchmark to 125 curated cases in v2.0 (25 APPLY, 30 MAYBE, 70 SKIP), overall accuracy dropped to 80.0%. Worse, the system became overly cautious—putting 17 of 25 good APPLY jobs into MAYBE (32.0% recall, 68.0% false negative rate).',
        ],
      },
      {
        id: 'what-to-measure',
        heading: 'Four Numbers Every AI Benchmark Should Track',
        paragraphs: [
          'A single "accuracy %" hides serious problems like false alarms or skipped opportunities. Track these four metrics together:',
        ],
        bullets: [
          'Decision Accuracy & Confusion Matrix: See exactly where good items get marked MAYBE or SKIP.',
          'False Positive vs. False Negative Rate: Know whether your system wastes effort on bad leads or misses good ones.',
          'Calibration Gap (ECE): Check whether "80% confident" predictions actually turn out right 80% of the time (in our v2.0 run, the 0.70–0.90 bucket was only 58% accurate).',
          'P50 / P95 Speed & Cost: Track typical and worst-case runtimes (10.55s P50, 13.47s P95, $0.073 total run cost across 125 cases).',
        ],
      },
      {
        id: 'statistical-limitations',
        heading: 'Statistical Limits of Small Eval Suites',
        paragraphs: [
          'With only 25–30 test cases, a single edge case flips your score by 3.5%, creating a wide margin of error. Worse, engineers often accidentally tune prompts specifically to pass those 28 familiar examples—so accuracy looks great in testing and drops on real user traffic.',
          'Use a 28-case suite as a fast sanity check on every change, but keep adding real production failures until you have 100+ balanced, unseen test cases.',
        ],
      },
      {
        id: 'building-the-suite',
        heading: 'Building a Suite That Stays Honest',
        paragraphs: [
          'Start with the failures you have already seen. Every production mistake, support complaint, and embarrassing demo becomes a case with the expected decision attached. Balance the classes deliberately: our 125-case suite used 25 APPLY, 30 MAYBE, and 70 SKIP because real inbound skews toward SKIP, but a suite with almost no positive cases cannot measure recall, which is exactly where our over-caution hid.',
          'Freeze a held-out slice you never tune against. The moment you adjust a prompt to pass a specific case, that case stops measuring generalisation. Keep the tuning set for iteration and the held-out set for the number you quote, and report both. Quoting 96.4% from 28 tuned cases while the held-out reality was 80% is the kind of honesty gap that destroys trust with technical buyers.',
        ],
        codeSnippet: {
          lang: 'typescript',
          title: 'Eval Gate in CI (Pseudocode)',
          code: `// Runs on every prompt or model change
const report = await runEvalSuite(cases)  // 125 labelled cases

assert(report.accuracy >= 0.80)
assert(report.injectionBlockRate === 1.0)
assert(report.applyRecall >= 0.30)        // watch over-caution
assert(report.p95LatencyMs < 15000)
// Fail the build if any gate regresses`,
        },
      },
    ],
    faqs: [
      {
        question: 'Is a 28-case AI benchmark enough for production?',
        answer:
          'It is a great starting smoke test for catching obvious breakages, but too small for high statistical confidence. In our own tests, expanding from 28 to 125 cases revealed hidden over-caution and calibration gaps.',
      },
      {
        question: 'Can AI benchmark tests run in normal CI?',
        answer:
          'Yes. Plain code checks (rule gates, format checks, and claim verifiers) run offline in milliseconds on every commit, while full model evaluations can run before prompt updates or model swaps.',
      },
      {
        question: 'How many eval cases do I need before quoting an accuracy number?',
        answer: 'Enough that one case does not swing the score: around 100 or more balanced cases, with a held-out slice you never tune against. Below that, quote the raw counts, like 27 of 28, so readers see the sample size.',
      },
      {
        question: 'What was the biggest lesson from the 28-to-125 expansion?',
        answer: 'Overall accuracy hid the real failure. The system was safe but over-cautious, missing 68% of good APPLY leads. Per-class recall and calibration mattered more than the headline percentage.',
      },
    ],
  },
  {
    slug: 'offline-first-react-native-hermes-100k-users',
    title: 'Scaling React Native to 100K+ Users: Hermes & Offline-First Sync',
    subtitle:
      'Architectural lessons on cutting app startup times, reducing drop-offs on weak networks, and lowering mobile crash rates.',
    description:
      'Practical React Native engineering guide for high-scale apps: Hermes pre-compilation, offline-first local storage, list optimization, and crash monitoring.',
    pillar: 'Mobile & Cloud',
    publishedAt: '2026-12-07',
    updatedAt: '2026-12-16',
    readingTime: '7 min read',
    tags: ['React Native', 'Hermes', 'Offline-First', 'WatermelonDB', 'Mobile Performance'],
    relatedServiceSlug: 'react-native-performance-optimization-expert',
    relatedPostSlugs: [
      'why-ai-must-never-mutate-a-financial-ledger',
      'verification-beats-generation-autonomous-code-repair',
    ],
    invariant: 'Build mobile screens to work smoothly on slow 3G and offline networks first; fast Wi-Fi works automatically.',
    tldr: [
      'In prior high-scale B2B mobile systems (100K+ users), moving core flows to an offline-first WatermelonDB layer helped cut session drop-offs by 25% on weak networks.',
      'Turning on Hermes pre-compiled code, lazy-loading secondary screens, and rendering only visible list rows cut cold startup time by 40% in those production builds.',
      'Every app differs: offline databases add migration complexity, and modern React Native versions replace older Flipper setups with built-in React Native DevTools.',
    ],
    comparisonTable: {
      caption: 'Historical Mobile Optimizations & Trade-Offs',
      headers: ['Technique', 'Problem Solved', 'Observed Historical Impact & Caveat'],
      rows: [
        ['Hermes + Lazy Screen Loading', 'Slow cold startup from heavy JS parsing', '40% faster startup observed in prior 100K+ ledger app'],
        ['WatermelonDB Offline Storage', 'Timeouts and lost actions on weak 3G', '25% drop-off reduction (adds local schema migration work)'],
        ['Visible-Row List Tuning', 'Scrolling stutter on long transaction lists', 'Sub-200ms UI response (requires stable item heights)'],
        ['Crashlytics + Native Guardrails', 'Sudden Android crashes in native modules', 'Halved crash rate from 5% to 2% across 3 logistics apps'],
      ],
    },
    sections: [
      {
        id: 'low-bandwidth-reality',
        heading: 'Why Network-First Mobile Apps Lose Users',
        paragraphs: [
          'On fast office Wi-Fi, waiting for an API response before showing a screen feels fine. Out in retail shops, warehouses, and rural delivery routes, waiting 4 seconds on every tap makes people quit or tap Save twice.',
          'Saving core records locally on the phone first lets screens respond instantly (<200ms), while syncing updates quietly in the background once signal returns.',
        ],
      },
      {
        id: 'startup-and-frame-budget',
        heading: 'Speeding Up Cold Launches and Long Lists',
        paragraphs: [
          'Never guess where an app is slow—profile it first. Across prior large-scale production work (100K+ active users), profiling startup and scrolling bottlenecks pointed to three high-impact changes that delivered a 40% faster launch:',
        ],
        bullets: [
          'Use the Hermes engine so app code is pre-compiled ahead of time instead of parsed on every cold launch.',
          'Load secondary screens and heavy charts only when opened, keeping the home screen light.',
          'Configure FlatList to render only visible rows on screen and avoid re-rendering unchanged items.',
        ],
      },
      {
        id: 'caveats-and-crash-reduction',
        heading: 'Cutting Crashes and Knowing the Trade-Offs',
        paragraphs: [
          'In prior multi-app logistics work (three React Native apps handling 10K+ daily orders), cutting crash rates from 5% down to 2% came primarily from fixing unguarded Android native modules, adding clean error boundaries, and speeding up backend APIs by 50% so phones stopped hitting memory-heavy retry loops.',
          'Two practical caveats to keep in mind today: first, offline databases like WatermelonDB add real engineering overhead for schema migrations and initial sync size. Second, while older projects used Flipper for profiling, modern React Native versions now ship the official React Native DevTools instead.',
        ],
      },
      {
        id: 'sync-and-conflict-rules',
        heading: 'Sync Rules: Where Offline-First Gets Hard',
        paragraphs: [
          'Storing data locally is the easy half. The hard half is deciding what happens when the phone and the server disagree: a record edited offline while a colleague changed it online, a payment recorded twice during a retry, a deleted item reappearing after sync. Decide conflict rules per entity before writing sync code. Append-only records like ledger entries and scans merge cleanly; mutable records like profiles need a last-write-wins or server-wins rule everyone agrees on.',
          'Make sync visible but quiet. Users on weak networks need to know their work is safe on the device and will upload later, without a spinner blocking the next task. A small pending count in the header beats a modal. In the 100K+ user ledger app, that confidence, screens responding instantly and sync happening in the background, was what cut session drop-offs, more than any single performance trick.',
        ],
        codeSnippet: {
          lang: 'typescript',
          title: 'FlatList Tuning Basics',
          code: `<FlatList
  data={transactions}
  keyExtractor={(item) => item.id}
  renderItem={renderRow}              // memoised row component
  initialNumToRender={12}
  maxToRenderPerBatch={12}
  windowSize={7}
  removeClippedSubviews
  getItemLayout={(_, index) => ({
    length: ROW_HEIGHT,
    offset: ROW_HEIGHT * index,
    index,
  })}
/>`,
        },
      },
    ],
    faqs: [
      {
        question: 'When is an offline-first database like WatermelonDB worth the extra complexity?',
        answer:
          'Use local-first storage when users must read or record critical work—like sales ledgers, warehouse scans, or field deliveries—in areas with spotty mobile internet. For simple content apps on reliable Wi-Fi, standard caching is simpler.',
      },
      {
        question: 'Are 40% startup speedups guaranteed for every React Native app?',
        answer:
          'No. That 40% gain was observed in a specific prior 100K+ user production app that moved from unoptimized bundles to Hermes + lazy loading. Your exact speedup depends on how heavy your current startup bundle is.',
      },
      {
        question: 'How do I handle sync conflicts in an offline-first app?',
        answer: 'Decide per entity before building: append-only records merge, mutable records use an agreed rule such as server-wins, and retries must be idempotent so a re-sent record never duplicates.',
      },
      {
        question: 'What should I profile first in a slow React Native app?',
        answer: 'Cold startup and the busiest list screen. Measure with Hermes and React Native DevTools, then fix bundle size, lazy loading, and list rendering before touching anything else.',
      },
    ],
  },
]

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug)
}
