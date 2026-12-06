# SEO, AEO & Technical Credibility Audit Report — Six Engineering Articles

**Audited Site:** `https://ghulam-mustafa.com`  
**Audit Date:** 2026-12-07  
**Scope:**
1. `/blog/why-ai-must-never-mutate-a-financial-ledger`
2. `/blog/confidence-gated-human-approvals-agentic-saas`
3. `/blog/verification-beats-generation-autonomous-code-repair`
4. `/blog/pre-llm-deterministic-gates-stop-prompt-injection`
5. `/blog/golden-benchmark-suites-for-production-ai-agents`
6. `/blog/offline-first-react-native-hermes-100k-users`

---

## 1. Initial Problems Discovered

### A. Technical SEO & Metadata Bugs (`src/app/blog/[slug]/page.tsx` & `layout.tsx`)
1. **Duplicate `<title>` Suffix:** `src/app/layout.tsx` configures `title.template: '%s | Ghulam Mustafa'`, while `src/app/blog/[slug]/page.tsx` returned `title: \`${post.title} | Ghulam Mustafa\``. This caused Next.js to render `<title>... | Ghulam Mustafa | Ghulam Mustafa</title>`, inflating title length and duplicating the author name in search snippets.
2. **Missing `BlogPosting` & `BreadcrumbList` JSON-LD:** Article pages emitted `TechArticle` and `FAQPage`, but lacked explicit `BlogPosting` structured data (with `wordCount`, `articleSection`, `image`, and `inLanguage`) and lacked `BreadcrumbList` JSON-LD + visible breadcrumb navigation.
3. **Incomplete Open Graph & Twitter Metadata:** `generateMetadata` on `/blog/[slug]` lacked `openGraph.images` and explicit `twitter` card fields (`summary_large_image`, `title`, `description`, `images`).
4. **Heading Hierarchy Skips & Table Semantics:** Related System/Service cards, the GM Labs CTA, and Further Reading jumped from `<h2>` to `<h3>` without parent `<h2>` section headings (or used `<p>`), and comparison table `<th>` cells lacked `scope="col"`.
5. **Uneven Internal Linking:** `otherPosts` simply sliced the first two entries of `blogPosts`, causing articles #3–#6 to link only to #1 and #2 instead of semantically paired articles.

### B. Technical Credibility, Evidence & Readability Gaps (`src/data/blogPosts.ts`)
1. **Ledger Code Snippet Precision Mismatch (`why-ai-must-never-mutate-a-financial-ledger`):** The article's TypeScript snippet used `number` (`amountMinor`), whereas the actual `agentic_crm` source repository (`src/modules/ledger/domain/journal-entry.entity.ts`) uses **`bigint`** (`debitCents: bigint`, `creditCents: bigint`). The article also lacked the semantic misclassification caveat (balanced math does not catch wrong expense categories) and needed clear framing as an architectural reference rather than a live bank deployment.
2. **Confidence Calibration Caveats (`confidence-gated-human-approvals-agentic-saas`):** Needed an explicit caveat that raw LLM certainty scores are often overconfident unless calibrated empirically, plus a warning on reviewer alert fatigue.
3. **Build-Only Verification Caveats (`verification-beats-generation-autonomous-code-repair`):** Needed to mention `DevFix`'s dual `process` + `http` checks (`src/verifier/index.js`) and explicitly state that a passing build (`exitCode === 0`) proves compilation—not runtime business logic when behavioral tests are missing—and that `80%` (`8/10`) was measured on a controlled 10-case benchmark.
4. **Prompt-Injection Filter Limits (`pre-llm-deterministic-gates-stop-prompt-injection`):** Lacked a clear limitation section explaining that static rules cannot block obfuscated, encoded, or newly phrased semantic jailbreaks without least-privilege tool boundaries and output verification.
5. **Small Benchmark Statistical Limits (`golden-benchmark-suites-for-production-ai-agents`):** Referenced only the early 28-case (`96.4%`) run without contrasting the expanded `freelance-eval@v2.0` (`125` cases in `omnibid/evals/results/LATEST_EVAL_REPORT.md`), where accuracy shifted to `80.0%` with `68.0%` false negatives (`32.0%` APPLY recall) and `9.32%` ECE.
6. **React Native Attribution & Tooling Caveats (`offline-first-react-native-hermes-100k-users`):** Needed clearer framing of `40%` startup speedup / `25%` drop-off reduction / `5% → 2%` crash-rate reduction as historical prior-work observations rather than universal baselines, plus trade-offs for `WatermelonDB` migrations and modern React Native DevTools vs. Flipper.
7. **Heavy Technical Jargon:** Dense phrases (`probabilistic parsing`, `IEEE-754`, `exact conservation laws`, `logprobs`, `data and control planes`, `retry storms`) reduced readability for non-technical founders and B2B decision-makers.

---

## 2. Checks That Already Passed Prior to Phase 3
- Self-referencing `<link rel="canonical">` (`https://ghulam-mustafa.com/blog/<slug>`).
- `robots.ts` explicitly allowing `*`, `GPTBot`, `PerplexityBot`, `ClaudeBot`, and `Google-Extended`.
- `sitemap.ts` including `/blog` and all six `/blog/*` URLs.
- Server-rendered HTML with clean mobile responsiveness and zero client-blocking content gates.
