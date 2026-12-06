---
title: "From PQ-Vault Paper to PQ Smart Wallet Prototype—and Quantum Zeitgeist Coverage"
description: "QTL ships an ERC-4337 ML-DSA-only smart account research prototype on Ethereum, following media coverage of PQ-Vault and SILMARILS-MV on Quantum Zeitgeist."
date: 2026-12-06
category: Research
source_name: Quantum Zeitgeist
source_title: "Campus Team Shrinks Ethereum Validator Certificates To 0.8MB"
source_url: https://quantumzeitgeist.com/ethereum-validator-certificate-size-reduction-proof/
excerpt: "PQ Smart Wallet implements PQ-only authorization from our PQ-Vault impossibility result. External coverage highlights certificate compression and IT signature bounds; QTL invites collaborators on pilots and audits."
---

Quantum Transition Labs has turned the **PQ-Vault** impossibility argument into a **working research prototype**, the [**PQ Smart Wallet**](/pq-smart-wallet/)—an **ERC-4337** smart account that accepts **only ML-DSA** (FIPS 204) for operations that could move funds, rotate keys, upgrade the contract, or change recovery. No ECDSA backdoor remains on those paths.

The broader **PQ-Vault** architecture ([arXiv:2610.29230](https://arxiv.org/abs/2610.29230); [GitHub](https://github.com/hassankhodaiemehr/PQ-Vault)) couples vault custody, PQ sidechain checkpoints, and dispute layers. The **PQ Smart Wallet** focuses the **account layer**: if a quantum adversary can break ECDSA, value must not sit behind ECDSA-controlled release checks—a point the paper proves for exposed on-chain keys on unmodified Ethereum.

## What the prototype includes

- **ML-DSA-only** smart account (NIST post-quantum signature standard)  
- **Key rotation** and **guardian recovery** with a veto window  
- **CLI and web wallet**, tested end to end on a **local Ethereum** chain with real FIPS 204 signatures  
- ~**1.3 million gas** per transfer—designed for **long-term, high-value** holdings, not everyday payments  
- **No L1 hard fork**, no new precompile, no mandatory sidechain for this wallet layer  

**Status:** research prototype, **not audited**; public testnet deployment is the next step. See the [PQ Smart Wallet solution page](/pq-smart-wallet/).

## Media coverage of our research

Independent outlets have highlighted recent UBC/QTL ledger-security work on **Quantum Zeitgeist**:

| Coverage | Topic | Link |
| --- | --- | --- |
| *Campus Team Shrinks Ethereum Validator Certificates To 0.8MB* | **PQ-Vault** compact certificates, quantum-safe custody on unmodified Ethereum | [quantumzeitgeist.com](https://quantumzeitgeist.com/ethereum-validator-certificate-size-reduction-proof/) |
| *Researchers Bound Signature Forgery To Q/q + 1/(q-1) Probability* | **SILMARILS-MV** information-theoretic multi-verifier bounds | [quantumzeitgeist.com](https://quantumzeitgeist.com/blockchains-signature-forgery-probability-bound-qq1q/) |

Treat press summaries as **entry points**; security decisions should still follow the [arXiv preprints](https://www.qtransitionlabs.com/research/) and your own threat models.

## Collaborate on productization

QTL is looking for partners to move from prototype to pilot:

- Treasuries, funds, and **custodians**  
- **ERC-4337** bundler and account-abstraction infrastructure teams  
- **Auditors** and smart-contract engineers  
- Investors and partners in **post-quantum** digital-asset security  

[**Contact QTL**](/contact/) or read the [December product map](/news/2026-12-05-pq-vault-it-signatures-market-pq-response/) for how PQ Smart Wallet fits alongside **SILMARILS-MV** and **QTL Wallet**.