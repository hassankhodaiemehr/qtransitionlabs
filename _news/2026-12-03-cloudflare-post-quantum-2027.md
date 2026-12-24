---
title: "Cloudflare Moves Its Full Post-Quantum Target from 2029 to the End of 2027"
description: "On 3 December 2026 Cloudflare said it will finish moving its products and internal infrastructure to post-quantum cryptography in 2027, two years earlier than its previous 2029 plan, and that it will require critical vendors to use post-quantum cryptography."
date: 2026-12-03
category: Industry
source_name: Cloudflare
source_title: "Project Quantum Leap: Cloudflare will be fully post-quantum in 2027"
source_url: https://blog.cloudflare.com/project-quantum-leap/
excerpt: "Cloudflare reports that 73% of browser connections to its network already use post-quantum encryption, while certificates still use classical authentication. The 2027 plan is about finishing authentication and internal systems, not about a newly broken public algorithm."
---

On **3 December 2026**, Cloudflare published [*Project Quantum Leap*](https://blog.cloudflare.com/project-quantum-leap/). The company had planned to be fully post-quantum by 2029. It now says it will complete that work in **2027**.

Cloudflare gives two reasons: quantum computers, which have driven its work since 2016, and AI-accelerated research, which it treats as a second reason to move faster. It also cites the 2 December joint statement from NSA, CISA, and the Office of the National Cyber Director. Cloudflare quotes that statement’s assessment that recent advances “do not present an immediate and widespread threat” to cryptography in use, and its call to upgrade digital infrastructure expeditiously.

## The timeline Cloudflare published

| Done by | Milestone, as Cloudflare stated it |
| --- | --- |
| End of 2026 | Key components, including the internal certificate authority, support post-quantum cryptography |
| Q1 2027 | Cloudflare is ready to issue post-quantum Merkle Tree Certificates |
| Q2 2027 | Internal and customer-facing interfaces support post-quantum JWT tokens and post-quantum TLS and SSH |
| End of 2027 | All Cloudflare products and internal infrastructure are fully post-quantum; critical vendors must use post-quantum cryptography to protect Cloudflare data |

Cloudflare says **73%** of human connections to its network already use post-quantum **encryption**, while those connections still use **classical certificates** for authentication. Encryption was upgraded first because recorded traffic can be decrypted later. Authentication can be attacked later without revealing past sessions, but replacing certificates across the internet still takes years. That is why the company is now accelerating authentication.

On **11 December**, Cloudflare added a nearer operational step in [*Ahead of the deadline*](https://blog.cloudflare.com/pq-your-domain/): it plans to reissue Cloudflare-managed visitor certificates that depend on a P-256 CA by **15 January 2027**, moving those chains to P-384. Cloudflare states plainly that P-384 is **not** post-quantum. It is an interim margin ahead of the browser trust dates.

## QTL reading

A vendor deadline is useful only if customers inventory what Cloudflare does not terminate for them: origin certificates they upload themselves, private PKI, code signing, and device identity. Treat 2027 as Cloudflare’s internal completion target, not as a universal internet cutover.

**Primary sources:** [Cloudflare, 3 December 2026](https://blog.cloudflare.com/project-quantum-leap/); [Cloudflare, 11 December 2026](https://blog.cloudflare.com/pq-your-domain/).
