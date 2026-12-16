# Safe AI Launch Checklist

Free checklist from GM Labs (https://agency.ghulam-mustafa.com) — 15 practical checks before you ship an AI feature to real users.

The principle behind every item: **AI suggests, code checks, a human approves.**

## 1. Guardrails

- [ ] Deterministic code checks every AI output before it reaches a user (format, ranges, business rules) — the model never has the final word alone.
- [ ] Prompt-injection defense: user input is treated as data, never as instructions, and tool calls are allow-listed.
- [ ] Safe fallback: when the model is unsure or fails, the product degrades gracefully instead of guessing.

## 2. Evals

- [ ] An eval set of real cases (start with 25–50) runs before every release, with a pass threshold you agreed in advance.
- [ ] You track quality over time, not once — model or prompt changes re-run the same evals.
- [ ] Failure cases are logged and reviewed weekly; each one becomes a new eval case.

## 3. Human Approval

- [ ] High-stakes actions (money, messages to customers, deletions) require a human approve step.
- [ ] Reviewers see the AI suggestion, the evidence behind it, and a one-click reject.
- [ ] Approval rate and override reasons are measured — they tell you where the AI is weak.

## 4. Cost & Latency

- [ ] Per-request token budget and timeout are set in code, with alerts before the bill surprises you.
- [ ] Cheap model first, expensive model only where evals prove it earns its cost.
- [ ] Caching and streaming keep perceived latency low; p95 latency is measured, not guessed.

## 5. Privacy & Data

- [ ] Your data never trains public models; zero-retention options are enabled where available.
- [ ] PII is minimized or redacted before it leaves your infrastructure.
- [ ] You can answer, in one sentence, what data the AI sees, where it goes, and how long it is kept.

---

Want this done for you in 7 days? The **Safe AI Pilot** adds one AI workflow to your product — fixed scope, USD 750–1,500, guardrails, evals and human approval built in.

- Book a 15-min fit call: https://cal.com/ghulam-mustafa-ecxxcu/15min
- Email: hello@ghulam-mustafa.com
- GM Labs: https://agency.ghulam-mustafa.com
