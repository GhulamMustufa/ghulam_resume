import type { BlogPost } from '@/types/blog'

export const blogPosts: BlogPost[] = [
  {
    slug: 'why-ai-must-never-mutate-a-financial-ledger',
    title: 'Why AI Must Never Directly Mutate a Financial Ledger',
    subtitle:
      'Keep AI strictly in the draft layer while TypeScript and PostgreSQL enforce double-entry accounting rules (Debits == Credits).',
    description:
      'A practical guide for AI accounting software: let AI suggest entries from messy documents, while deterministic code checks every balance and audit rule.',
    pillar: 'Fintech & Security',
    publishedAt: '2026-12-07',
    updatedAt: '2026-12-07',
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
    ],
  },
  {
    slug: 'confidence-gated-human-approvals-agentic-saas',
    title: 'Designing <95% Confidence Review Queues for AI Workflows',
    subtitle:
      'Route routine AI work automatically while pausing blurry, uncertain, or unusual items for fast 1-click human approval.',
    description:
      'How to add human-in-the-loop review queues to AI business tools: combining certainty thresholds with clear rule checks and avoiding reviewer fatigue.',
    pillar: 'Autonomous AI',
    publishedAt: '2026-12-07',
    updatedAt: '2026-12-07',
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
    ],
  },
  {
    slug: 'verification-beats-generation-autonomous-code-repair',
    title: 'Why Verification Beats Generation in AI Coding Agents',
    subtitle:
      'Lessons from an 80% recovery rate on a 10-case broken-repo benchmark using isolated Docker checks—and where build checks fall short.',
    description:
      'Why AI coding tools still fail on broken local builds, how sandboxed Docker verification proves fixes safely, and the real limits of build-only checks.',
    pillar: 'Autonomous AI',
    publishedAt: '2026-12-07',
    updatedAt: '2026-12-07',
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
    ],
  },
  {
    slug: 'pre-llm-deterministic-gates-stop-prompt-injection',
    title: 'Stopping Prompt Injection & Hallucinations With Pre-LLM Gates',
    subtitle:
      'How deterministic TypeScript rules filter bad inputs before AI runs—and why rule filters still need backup layers.',
    description:
      'A practical security guide for AI pipelines: block known bad inputs in TypeScript before calling the AI, force honest MAYBE states, and verify output claims.',
    pillar: 'Fintech & Security',
    publishedAt: '2026-12-07',
    updatedAt: '2026-12-07',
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
          'Achieved a 100% block rate on known scam and prompt-injection test cases across its evaluation suite.',
        ],
      },
      {
        id: 'limitations-of-deterministic-filters',
        heading: 'Limitations of Rule-Based Prompt-Injection Filters',
        paragraphs: [
          'Rule-based filters are fast and predictable, but they are not silver bullets. Attackers can disguise malicious instructions using encoded text, foreign languages, indirect metaphors, or brand-new phrasing that a static keyword list has never seen.',
          'Treat deterministic gates as your outer fence, not your whole security model: always restrict what tools the AI is allowed to call, keep sensitive secrets out of the prompt, and verify outputs before acting on them.',
        ],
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
    ],
  },
  {
    slug: 'golden-benchmark-suites-for-production-ai-agents',
    title: 'Why Small AI Benchmarks Mislead: Lessons From 28 vs. 125 Eval Cases',
    subtitle:
      'Why an AI pipeline scored 96.4% on 28 tests, dropped to 80.0% on 125 cases, and how to test prompts reliably.',
    description:
      'How to build Golden Benchmark Suites for AI workflows—and the real statistical limits of tiny test sets using actual v1 (28-case) vs. v2.0 (125-case) eval data.',
    pillar: 'Autonomous AI',
    publishedAt: '2026-12-07',
    updatedAt: '2026-12-07',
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
    updatedAt: '2026-12-07',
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
    ],
  },
]

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug)
}
