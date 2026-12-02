---
title: "AI Did Not Solve P vs NP: What the VP ≠ VNP Claims Actually Say"
description: "Anthropic and OpenAI posted claimed proofs that VP is not equal to VNP, Valiant’s algebraic analogue of P vs NP. QTL explains why that is not a solution of P vs NP, and what remains unverified."
date: 2026-11-23
category: Research
source_name: Anthropic
source_title: "VP ≠ VNP over every field — anthropics/formal-math"
source_url: https://github.com/anthropics/formal-math/blob/main/vp-vnp/README.md
excerpt: "On 23 November 2026 two labs posted machine-written proofs that VP ≠ VNP. Their own notes say this does not settle P vs NP. Lean can check the formal text; human mathematical review is not finished."
---

On **23 November 2026**, two frontier labs posted claimed resolutions of **Valiant’s 1979 conjecture** that the algebraic complexity classes **VP** and **VNP** are different. Social coverage often shortened that to “AI solved **P vs NP**.” The primary documents say otherwise.

## What was posted, and by whom

**Anthropic** merged a folder into [`anthropics/formal-math`](https://github.com/anthropics/formal-math/blob/main/vp-vnp/README.md) the same day. The README states the claim in plain language:

> For every field, circuits for the Hamiltonian cycle polynomial, and for the permanent outside characteristic 2, need more than m^(c (log m)^(1/3)) gates for all large m. The same holds for approximating circuits. So VP is a proper subset of VNP, and VNP is not contained in the closure of VP. **This does not settle P vs NP.**

Anthropic credits discovery to an **internal research Claude model**. Both the paper (*VP ≠ VNP over every field*, author line **Claude**) and the Lean 4 formalization “were written by AI models, and **no human mathematician has checked the proof**.” The artifact is marked unmaintained.

**OpenAI** posted its own November 23 preprint, [*VP and VNP are different*](https://github.com/openai/math/blob/main/preprints/VP-and-VNP-are-different-November-23-2026/README.md), in [`openai/math`](https://github.com/openai/math). Theorem 1.1 claims a border arithmetic-circuit lower bound of exp(Ω((log n)^(5/4))) for an explicit VNP family over every field; Corollary 1.2 transfers it to the directed Hamiltonian-cycle polynomial over every field and to the permanent outside characteristic two. A Lean proof of the exact VP–VNP separation is linked in the same repository. OpenAI’s README says later **24 November** manuscripts in that catalog **subsume** this edition and strengthen the quantitative bounds.

## Why VP ≠ VNP is not P ≠ NP

**P vs NP** asks whether every decision problem whose *yes* answers are easy to check on bits is also easy to solve on bits. **VP vs VNP** asks a different question: whether certain *polynomials* (the permanent, the Hamiltonian-cycle polynomial) can be computed by small **arithmetic circuits**—recipes of additions and multiplications that must be correct as algebraic identities, not merely on \(\{0,1\}\) inputs.

Boolean algorithms may use bit tricks that arithmetic circuits are not allowed to use. A separation in Valiant's model is a major complexity result if it holds. It does **not**, by itself:

- put a polynomial-time algorithm for 3-SAT, factoring, or lattice problems into **P**,
- prove **P ≠ NP**,
- or change the security of RSA, elliptic curves, **ML-KEM**, or **ML-DSA**.

Anthropic’s own README is the cleanest primary statement of that limit: the result “does not settle P vs NP.”

## How solid is the claim, as of this writing

Treat the status as **claimed, partly machine-checked, not yet a community theorem**.

| Check | What it shows | What it does not show |
| --- | --- | --- |
| Lean build and axiom audit (Anthropic’s instructions: only `propext`, `Classical.choice`, `Quot.sound`) | The formal text follows from those axioms if the build succeeds | That the Lean statement matches the English claim, or that every definition is the one mathematicians mean |
| Anthropic’s Comparator / second-kernel (`nanoda`) check, as documented in the repo | A second checker can replay the formal proof | Human acceptance of the mathematics |
| Anthropic README | Explicitly: no human mathematician has checked the proof | A Clay-style resolution |
| OpenAI November 23 note | The lab’s own later preprints are said to subsume this edition | Independent refereeing of the stronger bounds |

A public reproducibility note on Anthropic’s pull request reports a successful replay of the published formal checks. That is evidence about **machine replay**, not a finished semantic review. Until specialists in algebraic complexity accept the statements—and the definitions they depend on—the correct label is **unverified research artifact**, not “P vs NP is solved.”

## What security teams should do

Nothing in the production cryptography stack changes because of these posts. Do not brief executives that AI closed the Millennium problem, and do not treat VP ≠ VNP as a reason to pause or accelerate a specific algorithm sunset.

Do add both repositories to the same intake QTL already uses for [AI-scale mathematics](/news/2026-10-openai-math-pqc-security-map/) and [AI-assisted cryptanalysis](/news/2026-07-hawk-withdrawal-ai-cryptanalysis/): track whether the formal statements survive human review, and keep **P vs NP** language out of incident and migration updates until a claim actually concerns deployed hardness assumptions.

**Primary sources:** [Anthropic, *VP ≠ VNP over every field*](https://github.com/anthropics/formal-math/blob/main/vp-vnp/README.md); [OpenAI, *VP and VNP are different* (23 November 2026 edition)](https://github.com/openai/math/blob/main/preprints/VP-and-VNP-are-different-November-23-2026/README.md).
