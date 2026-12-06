---
title: "OpenAI and Anthropic on ‘Weaknesses’ in Internet Cryptography: Read the Statement, Not the Panic Thread"
description: "On 5 December 2026 OpenAI and Anthropic said unreleased models found pre-existing mathematical weaknesses in some online cryptography—not NIST PQC, not an immediate public break. QTL maps the primary text to action for blockchain and custody teams."
date: 2026-12-05
category: Research
source_name: Choblin on X (viral summary) · Anthropic & OpenAI
source_title: "Joint statement from Anthropic and OpenAI on recent advances in cryptography"
source_url: https://x.com/choblin29/status/2129267219917934894
excerpt: "A breaking-style post amplified a real joint statement. The companies name no broken algorithm, say ML-KEM/ML-DSA/SLH-DSA are unaffected, and urge faster PQC migration—not a proof that TLS or Ethereum keys failed overnight."
---

On **5 December 2026**, a widely shared post by [@choblin29 on X](https://x.com/choblin29/status/2129267219917934894) summarized a new [**joint statement from Anthropic and OpenAI**](https://www.anthropic.com/news/joint-statement-cryptography) on cryptography. The post’s tone—“BREAKING,” “weaknesses protecting the internet,” H1 **2027** migration—landed in the same feeds as **RSA-2048 rumors** and **Anthropic lattice** headlines. Security teams need the **primary text**, not the adrenaline.

**Primary sources (identical wording):**

- [Anthropic, 5 December 2026](https://www.anthropic.com/news/joint-statement-cryptography)  
- [OpenAI, 5 December 2026](https://openai.com/index/joint-statement-recent-advances-cryptography/)  

## What the companies actually said

In recent months, while testing **unreleased** models, researchers at **OpenAI and Anthropic separately** found weaknesses in **some** of the cryptography that protects the internet. The companies write that:

- The weaknesses are in the **underlying mathematics** and **have always existed**.  
- The findings **do not affect NIST’s post-quantum standards** (ML-KEM, ML-DSA, SLH-DSA).  
- They **aren’t an immediate threat to the public**.  
- The weaknesses are **unrelated to Anthropic’s recent papers on lattice cryptography** (see [QTL’s assessment](/news/2026-11-30-anthropic-galactic-quantum-algorithms-lattices/) of the November 2026 “galactic” lattice release).  

They reported the issues to the **U.S. government**, coordinated on disclosure timing, and link the government’s interest to its [**2 December announcement**](/news/2026-12-02-nsa-immediate-actions-cnsa-2/) (CNSA 2.0 immediate actions for National Security Systems) and the broader [**industry joint statement on NIST PQC**](/news/2026-12-02-industry-joint-statement-pqc/).

On migration, both labs say they are **pulling forward their own** move to post-quantum cryptography from a multi-year horizon to the **first half of 2027**, with **critical systems earlier**. They are **not** publishing methods, exact timelines, or the specific primitives affected in the public statement.

## What the viral post adds (and does not)

The [@choblin29](https://x.com/choblin29/status/2129267219917934894) post quotes the statement’s headline claims and embeds Anthropic’s link. It does **not** supply:

- a named broken algorithm or key size,  
- a factored RSA modulus,  
- a reproducible attack script, or  
- evidence that **deployed NIST PQC** parameter sets are compromised.  

That gap matters. Compare to the [Musk RSA-2048 rumor thread](/news/2026-11-29-musk-rsa-2048-rumor-validity/): amplification without a verifiable break is a **communications event**, not a cryptanalytic result your SOC can ticket as “patch now because math died.”

## How to read this alongside quantum and AI news

| Question | Answer from the 5 Dec statement |
| --- | --- |
| Is **ML-KEM / ML-DSA / SLH-DSA** dead? | **No** — explicitly excluded. |
| Should we **stop** PQC migration? | **No** — they **accelerate** internal PQC and endorse the government push. |
| Is there **zero** new risk? | **No** — undisclosed weaknesses in **some** legacy internet crypto; treat as a reason to **inventory and migrate**, not to freeze. |
| Did **AI “break the internet”** in public? | **Not in the disclosed sense** — unreleased models, undisclosed targets, **no immediate public threat** per the authors. |

Separately, **harvest-now, decrypt-later** remains rational even when today’s headlines are vague: adversaries can archive ciphertext and on-chain public keys without waiting for a press release. Blockchain operators still face **exposed ECDSA keys** on public ledgers—a problem architecture must address ([PQ-Vault](/news/2026-10-pq-vault-ethereum-custody/), [December QTL product map](/news/2026-12-05-pq-vault-it-signatures-market-pq-response/)).

## QTL recommendations for ledger and custody teams

1. **Anchor response plans in primary sources**—this statement, NSA/CISA guidance, and your own crypto inventory—not influencer “BREAKING” posts.  
2. **Accelerate NIST PQC** on new paths (TLS, VPN, code signing, internal PKI) consistent with [CNSA 2.0](/news/2026-12-02-nsa-immediate-actions-cnsa-2/) where applicable.  
3. **Do not conflate** lattice **research** papers with this **undisclosed classical weakness** story; Anthropic says they are unrelated.  
4. **Map blockchain exposure**: treasuries, bridge keys, and EOAs with on-chain pubkeys—market stress does not shrink archives.  
5. Run the [PQC readiness assessment](/pqc-readiness/) and attach **vault / permissioned-ledger** choices to one executive timeline.

## Bottom line

The **5 December 2026** joint statement is real and serious about **responsible disclosure, faster lab migration, and defender lead time**. It is **not** a public proof that RSA, TLS 1.3, or Ethereum consensus failed yesterday. Treat it as another forcing function on **PQC and crypto-agility**—exactly the program QTL has been building toward with **PQ-Vault**, **SILMARILS-MV**, and enterprise readiness work.

**Primary text:** [Anthropic](https://www.anthropic.com/news/joint-statement-cryptography) · [OpenAI](https://openai.com/index/joint-statement-recent-advances-cryptography/) · [Original viral summary on X](https://x.com/choblin29/status/2129267219917934894)