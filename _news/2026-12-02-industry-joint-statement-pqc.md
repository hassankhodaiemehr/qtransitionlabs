---
title: "Amazon, Anthropic, Apple, Cloudflare, Google, Microsoft, OpenAI, and Oracle Back a Faster PQC Migration"
description: "On 2 December 2026 eight companies that operate much of the public internet published a joint statement supporting U.S. guidance to adopt NIST post-quantum standards and to accelerate the migration."
date: 2026-12-02
category: Policy
source_name: Anthropic
source_title: "Joint statement on transition to post-quantum cryptography"
source_url: https://www.anthropic.com/news/joint-statement-post-quantum-cryptography
excerpt: "The statement is two sentences. It endorses NIST PQC standards and says the signatories are working to help organizations and governments make the change across the internet. It does not name a broken algorithm or a cutover date."
---

On **2 December 2026**, Amazon, Anthropic, Apple, Cloudflare, Google, Microsoft, OpenAI, and Oracle published a joint statement on the transition to post-quantum cryptography. Anthropic posted it at [anthropic.com/news/joint-statement-post-quantum-cryptography](https://www.anthropic.com/news/joint-statement-post-quantum-cryptography). OpenAI posted the same text at [openai.com/index/joint-statement-post-quantum-cryptography](https://openai.com/index/joint-statement-post-quantum-cryptography/).

The statement, in full:

> We strongly support the guidance issued by the U.S. government urging organizations to move to the algorithms in the National Institute of Standards and Technology (NIST) Post-Quantum Cryptography (PQC) standards and to accelerate the migration as soon as possible. We are working to support organizations and governments in implementing this change across the internet.

That is the entire public text. It names no product, no parameter set, and no date by which any of the eight companies will have finished.

## What the signatories committed to

Two claims are on the page.

1. They support U.S. government guidance that tells organizations to use the algorithms in the **NIST PQC standards** and to **accelerate** that migration.
2. They are working to help organizations and governments implement the change **across the internet**.

The NIST standards in force for that sentence are **FIPS 203 (ML-KEM)**, **FIPS 204 (ML-DSA)**, and **FIPS 205 (SLH-DSA)**. The same day’s NSA advisory for National Security Systems, [PP-26-4956](/news/2026-12-02-nsa-immediate-actions-cnsa-2/), is narrower: **CNSA 2.0** specifies **ML-KEM-1024** and **ML-DSA-87** for general use on NSS, with new commercial NSS required to support those algorithms from **2027**. The company statement points at the NIST standards. It does not say the signatories have adopted the CNSA 2.0 parameter floor for every customer.

The signatories run hyperscale cloud, device platforms, DNS and CDN infrastructure, productivity suites, and model APIs. A public alignment from that group is a procurement signal: customers waiting on TLS libraries, certificate services, operating systems, and managed key stores should expect PQC features to keep arriving, and should ask each vendor for a dated plan rather than treat the statement as one.

## What the statement does not establish

| Reading | What the text supports |
| --- | --- |
| Major internet operators want customers on NIST PQC, sooner | **Yes.** That is the statement. |
| Those companies will implement the change in their own stacks and in customer-facing services | **They say they are working to support organizations and governments.** The page gives no milestone. |
| A named algorithm is broken, or RSA-2048 has been factored | **No.** The statement does not describe an attack. |
| CNSA 2.0 sizes replace every NIST parameter set | **No.** NSS buyers still follow [PP-26-4956](/news/2026-12-02-nsa-immediate-actions-cnsa-2/). Everyone else still maps FIPS 203/204/205 to the security level the application needs. |
| Migration can wait for a single vendor flag day | **No.** “Across the internet” still depends on each relying party’s inventory, certificates, firmware, and long-lived data. |

## QTL perspective

Use the statement as cover for work that was already on the calendar under [OMB M-26-15](/news/2026-10-28-federal-pqc-migration-plan-deadline/) and the NSA advisory: cryptographic inventory, TLS 1.3 with PQC key establishment where the stack allows it, new roots of trust, and firmware signatures that can survive the life of the device. Ask Amazon, Apple, Cloudflare, Google, Microsoft, Oracle, and the model providers the same question NSA already put in front of NSS vendors: which products support NIST PQC today, which parameter sets, and what still requires a hardware refresh.

Quantum Transition Labs treats this as an industry commitment to the NIST standards, published the same day the U.S. government told National Security Systems to move faster. It is a reason to pull cutover plans forward. It is not a substitute for an inventory.

**Primary source:** [Anthropic, joint statement, 2 December 2026](https://www.anthropic.com/news/joint-statement-post-quantum-cryptography). Same text: [OpenAI](https://openai.com/index/joint-statement-post-quantum-cryptography/).
