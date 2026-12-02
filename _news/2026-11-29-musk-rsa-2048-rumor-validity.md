---
title: "Elon Musk and the RSA-2048 Rumor: What Was Actually Said"
description: "On 29 November 2026 Elon Musk replied that he had heard a rumor a frontier lab cracked RSA-2048. There is no public demonstration. QTL separates the post from evidence a security team can act on."
date: 2026-11-29
category: Research
source_name: Elon Musk on X
source_title: "Reply to Franz Bruckhoff, 29 November 2026"
source_url: https://x.com/elonmusk/status/2127095392907248028
excerpt: "Musk’s post is seven words of hearsay. It names no lab, no algorithm, and no factored modulus. RSA-2048 remains unbroken in public; migration should still be driven by quantum risk, not this thread."
---

On **29 November 2026**, Elon Musk replied on X to a thread about rumors that a frontier AI lab had factored **2048-bit RSA**. The reply, in full, is:

> I’ve heard this from a few people.

That is the primary text. The post is [status `2127095392907248028`](https://x.com/elonmusk/status/2127095392907248028). It does not name a laboratory, an algorithm, a modulus, a paper, or a witness who factored a key.

## What the thread claimed before Musk replied

The post Musk answered was itself a rumor, not a result. On **28 November 2026**, Franz Bruckhoff wrote that he had “just came off a call” and that “there are still rumors that one of the frontier AI labs cracked 2048-bit RSA,” then listed personal precautions (Ed25519 SSH keys, preferring TLS 1.3 with ECDSA, and similar steps). An earlier post on **26 November** framed the same rumor and argued that a real break might be withheld under secrecy statutes. Neither post publishes a factorization.

Musk’s reply **amplifies** that he has heard the rumor. It does not convert the rumor into a confirmed cryptanalytic result.

## What would count as a break

A claim that “RSA-2048 is broken” is an empirical statement. A security team should treat it as established only when independent cryptographers can check something like the following:

- a **properly generated** 2048-bit RSA modulus (not a challenge with a planted weakness, not a much smaller key),
- its **prime factors**,
- and an account of the **method and cost** that others can reproduce or at least audit.

None of that is in Musk’s post. As of this writing there is **no public demonstration** that a 2048-bit RSA key from a standard generation process has been factored by an AI lab.

## Nearby facts that are not this claim

Two adjacent stories are easy to weld onto the rumor. They answer different questions.

**Shorter RSA, with a published computation.** In September 2026, Steve Weis reported using Claude to help run a factorization of an **896-bit** challenge, on a large GPU fleet, over about ten days. His own note is the boundary condition: the run does **not** change the security of deployed **RSA-2048**. An 896-bit record is a data point about classical factoring cost. It is **1,152 bits short** of the key size in the rumor, and the cost of the number-field sieve does not jump that gap because a model helped operate a cluster.

**Anthropic’s 30 November lattice papers.** Those results, assessed in [our note on the Module-LWE work](/news/2026-11-30-anthropic-galactic-quantum-algorithms-lattices/), are about **structured lattices** and **quantum** algorithms for certain module problems. They are not a factorization of an RSA modulus. Anthropic’s own statement says the lattice results “do not have practical, real-world consequences for today’s security systems.” Conflating that release with “someone factored RSA-2048” mixes two hardness assumptions.

## Validity

| Claim in circulation | Status against the primary post |
| --- | --- |
| Musk said he has heard that a frontier lab cracked RSA-2048 | **Yes.** That is what the reply asserts, and only that. |
| Musk identified the lab or the method | **No.** |
| A 2048-bit RSA modulus has been publicly factored | **No** public evidence in the post or in a follow-up paper tied to it. |
| Organizations should treat RSA-2048 as operationally broken on the strength of this thread | **No.** Incident response needs a verifiable factorization, not a viral reply. |

Hearsay from unnamed people can still be a prompt to **ask vendors and national CSIRTs** whether they have a private advisory. It is not, by itself, a reason to declare production RSA failed.

## What to do anyway

The durable reasons to leave RSA and elliptic-curve public-key crypto are unchanged: **harvest-now-decrypt-later** and the expected arrival of a cryptographically relevant quantum computer, which is why NIST standardized **ML-KEM**, **ML-DSA**, and **SLH-DSA**. Musk’s reply does not move that schedule earlier, and it does not justify waiting.

Practical hygiene that was already good advice remains good advice: prefer modern TLS configurations, retire long-lived RSA where a PQC or hybrid option exists, and keep an inventory of where 2048-bit RSA still protects data with a long secrecy lifetime. If a lab later publishes factors of a real 2048-bit key, that is a different event—and it should be briefed from the paper and the modulus, not from this post.

**Primary source:** [Elon Musk on X, 29 November 2026](https://x.com/elonmusk/status/2127095392907248028), replying to Franz Bruckhoff’s 28 November rumor post.
