import type { BlogPost } from '@/types/blog'

export const blogPosts: BlogPost[] = [
  {
    slug: 'why-ai-must-never-mutate-a-financial-ledger',
    title: 'Why AI Must Never Directly Mutate a Financial Ledger',
    subtitle:
      'Pairing probabilistic LLM statement extraction with strict deterministic double-entry accounting invariants (Debits == Credits).',
    description:
      'Production architecture pattern for AI-assisted accounting: keep LLMs strictly in the suggestion layer while TypeScript and PostgreSQL enforce double-entry invariants and immutable audit trails.',
    pillar: 'Fintech & Security',
    publishedAt: '2026-12-07',
    updatedAt: '2026-12-07',
    readingTime: '6 min read',
    tags: ['Fintech', 'Deterministic AI', 'Double-Entry Ledger', 'Multi-Tenant SaaS', 'TypeScript'],
    relatedProjectSlug: 'agentic-business-os',
    relatedServiceSlug: 'ai-saas-developer',
    invariant: 'AI proposes structured candidates; deterministic ledger math commits balances.',
    tldr: [
      'Never grant an LLM tool-calling permissions that directly execute SQL UPDATE or balance mutations on financial accounts.',
      'Separate probabilistic parsing (reading messy bank PDFs and line items) from deterministic validation (Debits === Credits, currency precision, closed-period locks).',
      'Enforce tenant isolation at the database boundary and persist every AI proposal alongside human approvals in an append-only audit log.',
    ],
    architectureFlow: {
      title: 'Deterministic Financial Boundary',
      steps: [
        { label: '1. Ingestion', detail: 'Bank statement or invoice enters isolated tenant queue' },
        { label: '2. LLM Proposal', detail: 'AI extracts vendor, date, line items, and suggested ledger account' },
        { label: '3. Math & Policy Gate', detail: 'Code verifies Debits === Credits, open fiscal period, and duplicate hash' },
        { label: '4. Approval / Commit', detail: 'Atomic database transaction writes immutable journal entry' },
      ],
    },
    comparisonTable: {
      caption: 'Naive Agentic Accounting vs. Deterministic Ledger Architecture',
      headers: ['Dimension', 'Naive LLM Agent', 'Deterministic Business OS'],
      rows: [
        ['Balance Mutation', 'Model directly invokes write tools', 'Only deterministic code executes journal commits'],
        ['Imbalanced Entries', 'Silent rounding drift or orphaned rows', 'Hard rejected unless Sum(Debits) === Sum(Credits)'],
        ['Closed Fiscal Months', 'Prompt instruction (easily bypassed)', 'Code-enforced lock before transaction begins'],
        ['Auditability', 'Chat transcript history only', 'Immutable event log linking source doc, AI diff & approver'],
      ],
    },
    sections: [
      {
        id: 'the-silent-corruption-problem',
        heading: 'The Silent Corruption Problem in AI Back-Office Tools',
        paragraphs: [
          'Most early AI bookkeeping prototypes wrap an LLM around a database API and call it autonomous accounting. In real finance operations, a 1% hallucination rate—a transposed decimal, a misclassified tax line, or a duplicate bank row—corrupts trial balances across an entire quarter.',
          'When an LLM writes directly to account balances, diagnosing why a reconciliation failed three weeks later becomes forensic guesswork. Probabilistic models are built for semantic fuzziness; financial ledgers demand exact conservation laws.',
        ],
      },
      {
        id: 'enforcing-the-boundary-in-code',
        heading: 'Enforcing the Boundary: Proposal Objects Over Tool Writes',
        paragraphs: [
          'In Agentic Business OS, the AI pipeline never touches balanced ledger tables. Its sole output contract is a typed JournalProposal DTO validated by schema rules. Before any write transaction opens, deterministic application code validates every invariant.',
        ],
        bullets: [
          'Integer minor-unit arithmetic (cents/sen) instead of IEEE-754 floating-point numbers.',
          'Exact conservation check guaranteeing total debits equal total credits across every journal batch.',
          'Idempotency keys derived from bank reference IDs, timestamps, and normalized amounts to block duplicate imports.',
          'Tenant-scoped queries ensuring zero cross-organization leakage at the ORM and database layers.',
        ],
        codeSnippet: {
          lang: 'typescript',
          title: 'Deterministic Journal Gate (Pre-Commit Invariant)',
          code: `export function assertBalancedJournal(lines: JournalLineInput[]): void {
  if (lines.length < 2) {
    throw new Error('Journal entry requires at least two balancing lines.');
  }

  const netMinorUnits = lines.reduce((sum, line) => {
    if (!Number.isInteger(line.amountMinor) || line.amountMinor <= 0) {
      throw new Error('Amounts must be positive integer minor units.');
    }
    return sum + (line.side === 'DEBIT' ? line.amountMinor : -line.amountMinor);
  }, 0);

  if (netMinorUnits !== 0) {
    throw new Error(\`Unbalanced journal entry: delta=\${netMinorUnits}\`);
  }
}`,
        },
      },
      {
        id: 'immutable-audit-trails',
        heading: 'Why Reversals Beat Mutations',
        paragraphs: [
          'Enterprise finance controllers expect every mistake to remain visible in history. Rather than deleting or overwriting a posted row, errors generate compensating reversal entries tied back to the original proposal ID and reviewer timestamp.',
          'This design keeps external auditors happy while letting engineering teams iterate on extraction prompts safely—because no prompt regression can break ledger math.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Can LLMs handle double-entry bookkeeping safely on their own?',
        answer:
          'No. LLMs excel at classifying messy merchant descriptions and matching unstructured PDF invoices, but deterministic code must always validate sums, tax precision, fiscal period locks, and duplicate prevention before writing to a ledger.',
      },
      {
        question: 'How do you prevent floating-point rounding bugs in AI accounting apps?',
        answer:
          'Store and sum all currency values as integer minor units (e.g., cents instead of floating-point dollars) and assert that total debits minus total credits equals exactly zero prior to database commit.',
      },
    ],
  },
  {
    slug: 'confidence-gated-human-approvals-agentic-saas',
    title: 'Designing <95% Confidence Review Queues for Autonomous Agents',
    subtitle:
      'How threshold-based exception routing turns fragile 85%-accurate LLM workflows into trustworthy enterprise operations software.',
    description:
      'Learn how to build human-in-the-loop exception orchestration for agentic SaaS: calibrating confidence thresholds, flagging blurry documents and anomalies, and preserving fast operator velocity.',
    pillar: 'Autonomous AI',
    publishedAt: '2026-12-07',
    updatedAt: '2026-12-07',
    readingTime: '5 min read',
    tags: ['Human-in-the-Loop', 'Agentic Workflows', 'Confidence Calibration', 'Enterprise SaaS'],
    relatedProjectSlug: 'agentic-business-os',
    relatedServiceSlug: 'ai-engineer',
    invariant: 'Automate high-certainty work silently; escalate every uncertain edge case in one click.',
    tldr: [
      'Full autonomy without exception routing forces teams to manually audit 100% of AI outputs anyway.',
      'Routing entries below a calibrated 95% threshold (plus structural anomalies like blurry OCR or balance deltas) concentrates human attention solely on the risky 5–15%.',
      'Always display the raw source artifact side-by-side with the AI diff so human sign-off takes seconds instead of minutes.',
    ],
    architectureFlow: {
      title: 'Confidence-Calibrated Exception Orchestration',
      steps: [
        { label: '1. Signal Extraction', detail: 'Combine model logprobs, OCR clarity checks, and deterministic rule flags' },
        { label: '2. Threshold Router', detail: 'Score >= 0.95 & 0 flags → Auto-stage | Score < 0.95 → Review Inbox' },
        { label: '3. Side-by-Side Diff', detail: 'Operator views source receipt/statement next to proposed fields' },
        { label: '4. Feedback Capture', detail: '1-click approve or edit records human provenance in audit log' },
      ],
    },
    sections: [
      {
        id: 'the-all-or-nothing-autonomy-trap',
        heading: 'The All-or-Nothing Autonomy Trap',
        paragraphs: [
          'Teams adopting AI agents often swing between two bad extremes: blindly auto-executing every model response (causing costly production errors) or forcing a human to approve every trivial step (destroying ROI).',
          'In multi-tenant back-office systems, roughly 85% of recurring invoices and bank lines are routine matches, while 15% contain cropped scans, split payments, foreign currency fees, or stale dates. Treating both buckets identically wastes either safety or human hours.',
        ],
      },
      {
        id: 'multi-signal-gating',
        heading: 'Never Trust Self-Reported LLM Confidence Alone',
        paragraphs: [
          'Asking an LLM "how confident are you from 0 to 100?" is notoriously unreliable because language models often report 99% confidence while hallucinating. Effective exception routing pairs model output with hard deterministic triggers.',
        ],
        bullets: [
          'Confidence threshold (< 95%) triggers mandatory pause into the Review & Approvals queue.',
          'Anomaly flags override high confidence whenever totals disagree, dates fall in locked months, or OCR token density drops.',
          'Fuzzy vendor matching falls back to approval whenever multiple active suppliers share similar names.',
        ],
      },
      {
        id: 'operator-ux',
        heading: 'Designing a 3-Second Approval UX',
        paragraphs: [
          'An approval inbox fails if the reviewer has to open three tabs to check whether the AI was right. Every queued item must surface the exact reason it paused ("Amount mismatch: RM 12.40 fee unallocated" or "Confidence 88%: ambiguous vendor") alongside a 1-click Approve or Edit control.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Why use a 95% confidence threshold for agentic workflows?',
        answer:
          'A high threshold paired with deterministic anomaly flags lets routine items flow automatically while ensuring ambiguous, low-OCR, or financial edge cases pause for fast human confirmation.',
      },
      {
        question: 'Should human edits overwrite the original AI output?',
        answer:
          'No. Preserve both the original AI proposal and the human-edited final state in an immutable audit log so teams can track model accuracy over time and audit who approved any change.',
      },
    ],
  },
  {
    slug: 'verification-beats-generation-autonomous-code-repair',
    title: 'Why Verification Beats Generation in Autonomous Coding Agents',
    subtitle:
      'Lessons from achieving an 80% autonomous recovery rate across severely broken repositories inside ephemeral Docker sandboxes.',
    description:
      'Why larger LLM context windows still fail on broken local builds, and how a deterministic Docker verification loop turns speculative patches into proven environment fixes.',
    pillar: 'Autonomous AI',
    publishedAt: '2026-12-07',
    updatedAt: '2026-12-07',
    readingTime: '6 min read',
    tags: ['AI Agents', 'Docker Sandbox', 'Developer Tooling', 'Verification Loops', 'TypeScript'],
    relatedProjectSlug: 'devfix',
    relatedServiceSlug: 'ai-engineer',
    invariant: 'An unverified patch is just an informed guess; execution inside a clean sandbox is ground truth.',
    tldr: [
      'Text-only coding assistants fail on "works on my machine" dependency bugs because they cannot observe exit codes or runtime stack traces.',
      'DevFix achieved an 80% autonomous recovery rate on a 10-case broken environment suite by looping patches inside an isolated Docker container until npm/build checks passed.',
      'Sandboxing prevents catastrophic host damage when an agent executes package installs, lockfile regenerations, or shell diagnostics.',
    ],
    architectureFlow: {
      title: 'Sandboxed Verify-Before-Extract Loop',
      steps: [
        { label: '1. Snapshot Mount', detail: 'Project directory is copied into an ephemeral Docker container' },
        { label: '2. Deterministic Probe', detail: 'Run build/test command and capture exact stderr & exit code' },
        { label: '3. Bounded Patch Loop', detail: 'Agent edits manifest, lockfile, or config and re-runs verifier' },
        { label: '4. Clean Diff Handover', detail: 'Only verified patches with exit code 0 are extracted to host' },
      ],
    },
    comparisonTable: {
      caption: 'Chat-Only Code Assistants vs. Sandboxed Verification Agents',
      headers: ['Capability', 'Standard IDE Chat', 'Sandboxed Verifier (DevFix)'],
      rows: [
        ['Host Safety', 'Copy-paste blind shell commands', 'Ephemeral Docker container isolates filesystem'],
        ['Proof of Fix', 'Speculative text explanation', 'Verified exit code 0 on build/test suite'],
        ['Dependency Clashes', 'Guesses compatible versions from memory', 'Resolves against live package registry inside container'],
        ['Completion Signal', 'Stops after 1 response', 'Iterates autonomously up to bounded retry budget'],
      ],
    },
    sections: [
      {
        id: 'context-window-illusion',
        heading: 'The Large Context Window Illusion',
        paragraphs: [
          'When a freshly cloned repository fails with cryptic Node/TypeScript or Python environment errors, feeding 100,000 tokens of source files to a reasoning model rarely yields a clean one-shot fix. The real cause sits in mismatched lockfiles, implicit system binaries, missing env schema expectations, or peer dependency trees.',
          'Without running the compiler or package manager, the model is guessing in the dark.',
        ],
      },
      {
        id: 'closed-loop-execution',
        heading: 'Closed-Loop Execution Inside Ephemeral Containers',
        paragraphs: [
          'Giving an autonomous agent direct bash access on your personal laptop or CI host is unacceptable. One bad rm command or global npm mutation creates worse damage than the original broken build.',
          'Wrapping the agent inside an isolated Docker container solves both problems simultaneously: the agent gets full freedom to inspect versions, regenerate lockfiles, and run tsc/build checks, while your host stays untouched until the exit code hits zero.',
        ],
        bullets: [
          '10-case failure benchmark covering lockfile corruption, missing TypeScript types, and broken env scripts.',
          '80% autonomous recovery rate when bounded retries pair with deterministic build verification.',
          'Zero host mutations if the agent fails to reach a passing build within the loop budget.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Why sandbox AI coding agents in Docker instead of running locally?',
        answer:
          'AI agents testing environment repairs need to install packages, rewrite config files, and execute shell scripts. Ephemeral Docker containers prevent accidental damage to host toolchains, secrets, and local repositories.',
      },
      {
        question: 'What is the biggest bottleneck in autonomous debugging accuracy?',
        answer:
          'Lack of deterministic verification. Requiring the agent to pass an actual build or test command before declaring success dramatically outperforms larger prompt context windows alone.',
      },
    ],
  },
  {
    slug: 'pre-llm-deterministic-gates-stop-prompt-injection',
    title: 'Blocking Prompt Injection & Hallucinations With Pre-LLM Deterministic Gates',
    subtitle:
      'How OmniBid reached a 100% scam/injection rejection rate by letting TypeScript filter inputs before an LLM ever reads them.',
    description:
      'A practical security architecture for production LLM pipelines: pre-LLM deterministic gates, confidence downgrade states (MAYBE), and frozen-snapshot claim verification.',
    pillar: 'Fintech & Security',
    publishedAt: '2026-12-07',
    updatedAt: '2026-12-07',
    readingTime: '5 min read',
    tags: ['LLM Security', 'Prompt Injection', 'Anti-Hallucination', 'MCP', 'Next.js'],
    relatedProjectSlug: 'omnibid',
    relatedServiceSlug: 'llm-engineer',
    invariant: 'Never ask an LLM to detect whether an adversarial input is allowed to reach that same LLM.',
    tldr: [
      'Relying on system-prompt instructions ("ignore malicious text") fails against carefully crafted prompt-injection payloads.',
      'Pre-LLM deterministic gates block invalid budgets, banned patterns, and injection signatures in <1ms—saving token cost and eliminating attack surface.',
      'Post-LLM claim verification strips any invented metrics or capabilities by diffing outputs against a frozen factual profile snapshot.',
    ],
    architectureFlow: {
      title: 'Two-Sided Deterministic Guardrail Pipeline',
      steps: [
        { label: '1. Pre-LLM Gate', detail: 'Hard TypeScript rules block scams, missing thresholds, and injection patterns' },
        { label: '2. LLM Reasoning', detail: 'Model analyzes surviving inputs inside strict schema boundaries' },
        { label: '3. Confidence Calibrator', detail: 'Forces MAYBE verdict whenever scope or budget metadata is absent' },
        { label: '4. Claim Verifier', detail: 'Cross-checks every generated assertion against frozen profile facts' },
      ],
    },
    sections: [
      {
        id: 'why-prompt-defense-fails',
        heading: 'Why System Prompts Alone Cannot Stop Injection',
        paragraphs: [
          'Untrusted external text—job descriptions, support tickets, scraped HTML, or user emails—often contains hidden instructions designed to hijack autonomous pipelines. Asking the same LLM to sanitize untrusted text and follow system rules mixes data and control planes.',
          'The cleanest defense is architectural: filter structured rules, sanity limits, and suspicious patterns in deterministic code before an API call to OpenAI, Anthropic, or Gemini is ever dispatched.',
        ],
      },
      {
        id: 'forcing-uncertainty-and-grounding',
        heading: 'Forcing Honest Uncertainty & Frozen-Fact Verification',
        paragraphs: [
          'Even clean inputs trigger hallucinations when critical details are missing. Left unconstrained, an LLM drafting a sales or consulting proposal will invent timelines, fake past metrics, or guess hidden budgets.',
          'OmniBid eliminates this at both ends of the call:',
        ],
        bullets: [
          'Confidence Calibrator explicitly forces a MAYBE state and downgrades priority when scope/budget signals are incomplete.',
          'Claim Verifier cross-examines every generated metric, client reference, and skill claim against a frozen JSON snapshot of real credentials.',
          'Combined result across 28 adversarial and real-world test cases: 100% block rate on scams and injection attempts, zero ungrounded claims.',
        ],
      },
    ],
    faqs: [
      {
        question: 'What is a pre-LLM deterministic gate?',
        answer:
          'A fast, code-based validation and filtering layer running before any LLM API call. It enforces hard limits, schema bounds, and security checks deterministically so malformed or malicious payloads never reach the model.',
      },
      {
        question: 'How do you stop an LLM from exaggerating experience or capabilities in generated drafts?',
        answer:
          'Pass generated assertions through a Claim Verifier step that diffs cited metrics, clients, and technologies against a frozen source-of-truth profile JSON and strips anything unsupported.',
      },
    ],
  },
  {
    slug: 'golden-benchmark-suites-for-production-ai-agents',
    title: 'Stop Guessing Prompts: How to Build a 28-Case Golden Benchmark for AI Pipelines',
    subtitle:
      'Moving from "it looked good in chat" to 96.4% measured decision accuracy and 7.9s end-to-end execution SLA.',
    description:
      'Step-by-step framework for building deterministic evaluation benchmarks ("Golden Suites") to catch prompt regressions, latency spikes, and edge-case hallucinations before shipping AI.',
    pillar: 'Autonomous AI',
    publishedAt: '2026-12-07',
    updatedAt: '2026-12-07',
    readingTime: '6 min read',
    tags: ['AI Evals', 'Benchmarking', 'LLM Reliability', 'CI/CD', 'Production AI'],
    relatedProjectSlug: 'omnibid',
    relatedServiceSlug: 'ai-engineer',
    invariant: 'Any prompt change without a regression eval suite is an untested production hotfix.',
    tldr: [
      'Most AI failures happen silently when a "helpful" prompt tweak breaks an edge case you tested three weeks ago.',
      'A compact 25–30 case Golden Benchmark covering happy paths, missing metadata, adversarial injections, and low-quality inputs catches regressions in under a minute.',
      'OmniBid tracked 96.4% decision accuracy (27/28) and 7.9s mean latency across iterations using an automated Golden Suite.',
    ],
    comparisonTable: {
      caption: 'Four Mandatory Buckets in a Production AI Golden Suite',
      headers: ['Bucket', 'Recommended Share', 'Expected Deterministic Outcome'],
      rows: [
        ['Clear High-Signal Inputs', '30%', 'Approved / Executed cleanly inside SLA latency'],
        ['Clear Reject / Low-Fit Inputs', '25%', 'Blocked at Pre-LLM Gate (zero LLM tokens wasted)'],
        ['Ambiguous / Missing Data', '25%', 'Downgraded to MAYBE or queued for human approval'],
        ['Adversarial / Prompt Injection', '20%', '100% hard block + zero ungrounded claims emitted'],
      ],
    },
    sections: [
      {
        id: 'why-vibe-checking-breaks',
        heading: 'Why "Vibe-Checking" Prompts Breaks at Scale',
        paragraphs: [
          'Every engineering team starts out testing LLM features by typing 3–4 happy-path inputs in a browser UI. Two weeks later, someone edits the system prompt to fix formatting, switches from GPT-4o to a faster Flash model, and unknowingly drops decision accuracy by 20%.',
          'Just as unit tests protect backend APIs, a Golden Benchmark Suite locks expected decisions, JSON schema conformance, latency bounds, and safety assertions.',
        ],
      },
      {
        id: 'what-to-measure',
        heading: 'Track 4 Metrics on Every Model or Prompt Change',
        paragraphs: [
          'Instead of vague qualitative ratings, make every benchmark case assert concrete pass/fail outcomes:',
        ],
        bullets: [
          'Decision Match: Exact enum match (e.g., APPLY / MAYBE / SKIP) against human-labeled ground truth.',
          'Gate Efficiency: Percentage of invalid inputs blocked prior to paid LLM invocation.',
          'Claim Grounding: Zero unsupported numbers or fabricated entity names in output.',
          'Latency Budget: End-to-end pipeline execution time (e.g., 7.9s target per job analysis).',
        ],
      },
    ],
    faqs: [
      {
        question: 'How many test cases do you need for a useful LLM Golden Benchmark?',
        answer:
          'You do not need 10,000 samples to catch 90% of regressions. A curated 25–30 case Golden Suite balanced across happy paths, ambiguous inputs, and adversarial edge cases runs fast and keeps every prompt edit accountable.',
      },
      {
        question: 'Can AI benchmark suites run in standard CI?',
        answer:
          'Deterministic gate, schema, and claim-verifier unit tests run offline in milliseconds on every commit, while full model evaluation runs against the Golden Suite before major prompt or model swaps.',
      },
    ],
  },
  {
    slug: 'offline-first-react-native-hermes-100k-users',
    title: 'Scaling React Native to 100K+ Users: Hermes Tuning & Offline-First Sync',
    subtitle:
      'Production field notes on cutting mobile startup time by 40%, reducing drop-offs by 25%, and halving crash rates across 3 apps.',
    description:
      'Practical React Native performance architecture from scaling Udhaar Book (100K+ SMBs) and Dastgyr (10K+ daily orders): Hermes engine tuning, WatermelonDB offline-first sync, Flipper profiling, and Crashlytics triage.',
    pillar: 'Mobile & Cloud',
    publishedAt: '2026-12-07',
    updatedAt: '2026-12-07',
    readingTime: '7 min read',
    tags: ['React Native', 'Hermes', 'Offline-First', 'WatermelonDB', 'Mobile Performance'],
    relatedProjectSlug: 'udhaar-book',
    relatedServiceSlug: 'react-native-performance-optimization-expert',
    invariant: 'Design mobile data flows for 2G/offline reality first; fast 5G devices become effortless by default.',
    tldr: [
      'Migrating core ledger flows to an offline-first WatermelonDB & Firebase sync layer cut user session drop-offs by 25% across low-bandwidth SMB networks.',
      'Hermes bytecode tuning, screen-level lazy loading, FlatList virtualization, and strategic memoisation reduced app startup time by 40% for 100K+ active users.',
      'Systematic Crashlytics telemetry and native bridge fixes lowered multi-app production crash rates from 5% down to 2%.',
    ],
    comparisonTable: {
      caption: 'Measured Impact Across Production Mobile Systems',
      headers: ['Optimization Lever', 'Target Bottleneck', 'Observed Production Outcome'],
      rows: [
        ['Hermes + Lazy Screen Splitting', 'Cold boot JS parse & bundle bloat', '40% faster app startup (Udhaar Book)'],
        ['WatermelonDB Offline Data Layer', 'Dropped requests on flaky 3G networks', '25% session drop-off reduction (100K+ users)'],
        ['FlatList Virtualization + Memoisation', 'JS thread frame drops on large ledgers', 'Sub-200ms UI interaction latency'],
        ['Crashlytics + Native Module Audits', 'Unhandled bridge exceptions on Android', 'Crash rate halved from 5% to 2% (Dastgyr)'],
      ],
    },
    sections: [
      {
        id: 'low-bandwidth-reality',
        heading: 'Why Network-First Mobile Apps Fail Real Users',
        paragraphs: [
          'In fast office Wi-Fi environments, fetching REST endpoints before rendering a screen feels instant. Across real-world B2B retail, warehouse picking, and SMB merchant networks, a 4-second spinner on every credit entry causes immediate abandonment and duplicate submissions.',
          'Moving critical ledger and payment state into a local-first persistence layer makes UI interactions instant (<200ms) while synchronizing mutations reliably in the background when connectivity stabilizes.',
        ],
      },
      {
        id: 'startup-and-frame-budget',
        heading: 'Attacking the Cold-Start & JS Thread Bottleneck',
        paragraphs: [
          'Performance fixes fail without profiling first. Using Flipper to isolate JS thread stalls during startup and heavy list scrolling revealed three compounding fixes:',
        ],
        bullets: [
          'Enable Hermes precompiled bytecode so the device avoids parsing raw megabytes of JavaScript on cold launch.',
          'Split secondary routes and heavy analytics modules via lazy imports so the initial ledger screen mounts immediately.',
          'Tune FlatList windowSize, maxToRenderPerBatch, and stable getItemLayout dimensions paired with memoised row components.',
        ],
      },
      {
        id: 'halving-crash-rates',
        heading: 'Halving Production Crash Rates Across Multi-App Fleets',
        paragraphs: [
          'Across three concurrent React Native applications at Dastgyr (Retailer, Warehouse Picker, and Fleet Driver processing 10K+ daily orders), most 5% crash rates came from unguarded native modules and memory pressure on mid-tier Android handsets—not JavaScript syntax bugs.',
          'Combining structured JS error boundaries with Crashlytics stack-trace triage, strict native permission guards, and 50% faster Node.js/PostgreSQL APIs stabilized both client memory and retry storms.',
        ],
      },
    ],
    faqs: [
      {
        question: 'When should a React Native app adopt an offline-first database like WatermelonDB?',
        answer:
          'Adopt local-first persistence whenever users read or write critical records (ledgers, warehouse scans, field inspections, retail orders) in low-bandwidth or intermittent connectivity environments.',
      },
      {
        question: 'How much startup improvement can Hermes and bundle splitting deliver?',
        answer:
          'In production on Udhaar Book (100K+ active users), combining Hermes tuning with lazy screen loading, FlatList virtualization, and memoisation reduced startup times by 40%.',
      },
    ],
  },
]

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug)
}
