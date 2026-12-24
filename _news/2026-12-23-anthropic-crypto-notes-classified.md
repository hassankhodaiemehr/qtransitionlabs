---
title: "Anthropic’s Crypto-Notes: 222 Rough Papers, Classified for QTL"
description: "Anthropic published 222 unverified cryptography notes in anthropics/crypto-notes. QTL classifies the set by theme and importance, with an interactive explorer of findings and what each note would mean for post-quantum migration if it holds."
date: 2026-12-23
category: Research
source_name: Anthropic
source_title: "anthropics/crypto-notes — rough notes and working ideas"
source_url: https://github.com/anthropics/crypto-notes/tree/main
excerpt: "Anthropic posted 222 rough cryptography notes, credited to Claude and mostly formalized in Lean. None are peer-reviewed. QTL’s interactive classification separates usable PQC engineering from foundational claims and extraordinary results that must be checked before anyone cites them."
script: /assets/js/crypto-notes.js
stylesheet_extra: /assets/css/crypto-notes.css
---

Anthropic has published a large public dump of cryptography notes in [`anthropics/crypto-notes`](https://github.com/anthropics/crypto-notes/tree/main): **222 notes**, numbered **000001–000222**. The repository describes them as *“rough notes and working ideas … presented ‘as is’, without warranty of any kind.”* They are credited **“By Claude,”** most ship with Lean formalizations, and the repository does not accept pull requests or issues.

That is a research signal, not a standards update. **Nothing in this set is peer-reviewed**, and a successful Lean build only checks the formal statement in the file. Several complexity notes claim results of a scale that, if independently verified, would be landmark. Treat every such claim as **unverified** until independent cryptographers have checked it.

This News briefing is the public entry point. The same interactive classification also lives on the [full reading guide](/anthropic-crypto-notes/).

## What the notes actually cover

QTL grouped the notes using the repository’s own index (note **000017**), then scored each one for QTL work:

| Group | Notes | QTL relevance |
| --- | --- | --- |
| Applied PQC and verified implementation | 000001–000016 | Direct |
| Index | 000017 | Guide |
| What public-key encryption needs | 000018–000093 | Foundational |
| Proofs about standard tools | 000094–000138 | Foundational |
| Complexity and mathematics | 000139–000221 | Contextual |
| Formal-methods bridge to VCVio | 000222 | Foundational |

**Direct** notes are the only ones an engineer can use this quarter: threshold ML-DSA, fast ML-KEM/ML-DSA/SHA-3, a machine-code security proof for ML-DSA, and FIPS standards transcribed into Lean. **Foundational** notes change which assumptions or constructions the field can build on, if the proofs hold. **Contextual** notes bound what cryptography can hope for; they do not change a deployment decision today.

## What matters for QTL, if the proofs hold

- **Custody and wallets.** Notes **000001**, **000006**, **000008** and **000010** are a design catalogue for threshold post-quantum signing with unmodified verifiers — the constraint that governs PQ Smart Wallet and PQ-Vault-style custody.
- **Assurance for regulated migration.** **000014** + **000015** + **000007** sketch a verified stack from specification to processor model to binary. That is the long-term answer to checking code against an approved spec, beyond test vectors and review.
- **Assumption diversity.** The LPN / LWE / code-equivalence reduction web argues for hybrids across hardness families, not a structured-lattice monoculture.
- **Nothing here changes deployment guidance today.** Keep **ML-KEM**, **ML-DSA** and **SLH-DSA** on the roadmap. No note in this set is a practical break of a NIST parameter set.

Click any note below for its **summary of findings** and its **importance for QTL**. Filter by group, relevance, or minimum importance; search titles and summaries; or isolate extraordinary claims. Importance **5** means review now for QTL engineering or assurance work; **4** is high relevance to a QTL research or service line; **3** is a foundational watch item; **2** is contextual.

{% include crypto-notes-explorer.html %}

## How to read a claim from this set

QTL has **not** independently verified any proof here. Before relying on a note, read its `SOUNDNESS.md` and Lean coverage statement, and look for independent confirmation — the same discipline we applied to Anthropic’s November 2026 lattice release in our [validity assessment](/news/2026-11-30-anthropic-galactic-quantum-algorithms-lattices/).

Repository README text and note summaries are Anthropic’s / Claude’s. Classification, importance ratings, and significance judgements are QTL’s.

**Primary source:** [anthropics/crypto-notes](https://github.com/anthropics/crypto-notes/tree/main). Full QTL reading guide: [/anthropic-crypto-notes/](/anthropic-crypto-notes/).
