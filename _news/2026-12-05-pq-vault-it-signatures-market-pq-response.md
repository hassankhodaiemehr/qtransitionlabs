---
title: "Lower Crypto Prices, Faster PQ Timelines: PQ-Vault and IT Signatures as QTL’s Answer"
description: "Digital-asset drawdowns tighten budgets while NIST PQC migration accelerates. QTL maps SILMARILS, SILMARILS-MV, and PQ-Vault—from research to custody, wallets, and permissioned consensus—plus verifiable zk-ML for regulated AI."
date: 2026-12-05
category: Research
source_name: Quantum Transition Labs
source_title: "QTL research portfolio: SILMARILS, SILMARILS-MV, PQ-Vault, and zk-ML"
source_url: https://www.qtransitionlabs.com/research/
excerpt: "Market stress and policy shock do not pause harvest-now-decrypt-later risk. QTL offers PQ-Vault for quantum-safe Ethereum custody without L1 changes, information-theoretic signatures for permissioned committees, and a path from papers to products."
---

Public digital-asset markets have spent much of late 2026 in **sharp drawdowns**: treasuries are marked down, headcount is frozen, and “quantum planning” slides to next quarter. In parallel, the **post-quantum clock moved forward**—[eight major internet operators endorsed NIST PQC migration](/news/2026-12-02-industry-joint-statement-pqc/) on 2 December, and [NSA CNSA 2.0 immediate actions](/news/2026-12-02-nsa-immediate-actions-cnsa-2/) keep raising the floor for high-assurance buyers. Those two pressures point to the same engineering problem: **long-lived keys and custody paths that were acceptable in a bull market are liabilities when capital and trust are scarce.**

Quantum Transition Labs publishes and builds around a simple split:

| Setting | Threat | QTL line |
| --- | --- | --- |
| **Public chains** (Ethereum and EVM assets) | **Exposed classical public keys** on L1; HNDL before any CRQC headline | [**PQ-Vault**](/news/2026-10-pq-vault-ethereum-custody/) |
| **Permissioned ledgers & regulated networks** | PQC signature **inflation** on committees; need auditable, compact authentication | [**SILMARILS**](/demo/) and [**SILMARILS-MV**](/news/2026-10-silmarils-mv-multiverifier-signatures/) |
| **High-assurance signing at the edge** | Host malware + **large PQC keys** in software-only wallets | [**QTL Wallet**](/qtl-wallet/) |
| **AI services under compliance pressure** | Prove inference without exposing weights; **succinct PQ zk** arguments over real floating-point stacks | [**SuccinctPQ**](https://github.com/hassankhodaiemehr/SuccinctPQ) · [arXiv:2611.29188](https://arxiv.org/abs/2611.29188) |

## What our papers establish

### SILMARILS ([arXiv:2605.03230](https://arxiv.org/abs/2605.03230))

**SILMARILS** is an information-theoretic, **designated-verifier** authentication primitive—about **160 bytes** per signature in the demo models, aimed at permissioned consensus and ledger hot paths where the verifier set is known. It is **not** a universal drop-in for ECDSA on public Ethereum; it is a **session-layer** tool when you control who verifies blocks and client proofs. Explore behavior in the [interactive demo](/demo/).

### SILMARILS-MV ([arXiv:2610.31814](https://arxiv.org/abs/2610.31814))

**SILMARILS-MV** extends the line to **multi-verifier** permissioned blockchains: dealer-free MPC key issuance, linear aggregation, **threshold notarization**, and measured gains versus ML-DSA-class traffic at large committees (see our [research note](/news/2026-10-silmarils-mv-multiverifier-signatures/)). Public code: [github.com/hassankhodaiemehr/silmarils-mv](https://github.com/hassankhodaiemehr/silmarils-mv).

### SuccinctPQ — post-quantum zk-ML ([github.com/hassankhodaiemehr/SuccinctPQ](https://github.com/hassankhodaiemehr/SuccinctPQ))

**Ziv Meets Sumcheck** ([arXiv:2611.29188](https://arxiv.org/abs/2611.29188)) develops **succinct post-quantum zero-knowledge proofs of floating-point language-model inference**—proving the arithmetic deployments actually run (correctly rounded matrix products), not integer stand-ins. The reference project [**SuccinctPQ**](https://github.com/hassankhodaiemehr/SuccinctPQ) documents the preprint and implementation status (prototype code available on request from QTL). Reported benchmarks include a full **GPT-2 small** forward pass proved in about **19 minutes** and verified in **21 seconds** on commodity cores—relevant when regulators and enterprise buyers ask for **verifiable AI** without publishing model weights.

### PQ-Vault ([arXiv:2610.29230](https://arxiv.org/abs/2610.29230))

**PQ-Vault** addresses a harder public-chain fact: on **unmodified Ethereum**, accounts whose **public keys already appear on chain cannot be made quantum-safe in place**. Survivable funds must move behind **contract logic** that depends on **quantum-safe verification**—vault custody, checkpoint certificates on a PQ sidechain, and optimistic dispute/fraud proofs without pairing-based SNARK shortcuts that break the paper’s quantum threat model. See the full [PQ-Vault analysis](/news/2026-10-pq-vault-ethereum-custody/).

## How PQ-Vault and IT signatures resolve the issue—in practice

**For exchanges, custodians, DAO treasuries, and stablecoin reserve operators**

1. **Inventory exposed keys** (EOAs, early contract owners, legacy multisigs). Market dips do not shrink ciphertext already stored for HNDL.  
2. **Define a vault migration lane**: user or institutional funds route into **PQ-Vault contracts**; releases follow PQ checkpoint committees, not classical signatures on leaked keys.  
3. **Keep L1 politics out of your timeline**: PQ-Vault is designed for **unmodified Ethereum rules**—you do not wait for a hypothetical chain-wide signature fork to protect *your* treasury.  

**For permissioned chains, CBDC pilots, and consortium DLT**

1. **Stop sizing committees with naive ML-DSA byte math.** Model bytes × validators × blocks; then compare SILMARILS-MV’s **constant-size certificates** and reported **~22×** authentication savings at 1,000 validators in the preprint.  
2. **Pair IT authentication with PQC where PKIX requires it**—hybrid session layers (e.g., SLH-DSA at enrollment, SILMARILS on the hot path) appear in our demo narratives.  
3. **Use MPC issuance models** when “trusted dealer” key generation is unacceptable for regulators.

Together, PQ-Vault answers **“where do we put assets on public networks?”** while SILMARILS-MV answers **“how do validators authenticate without drowning in PQC bytes?”**

## How QTL can deliver PQ-Vault and wallet security commercially

We engage on **research-backed products**, not slide-deck PQ:

| Offering | Who it serves | What you get |
| --- | --- | --- |
| **PQ-Vault architecture & integration** | Custodians, L2 operators, treasury desks | Threat-model workshops, vault/sidechain parameterization, checkpoint committee design, gas and certificate benchmarking against your validator count |
| **Migration and custody playbooks** | Exchanges, funds, corporates holding on-chain assets | Exposed-key inventory, phased move-to-vault runbooks, dispute-window operations, alignment with [PQC readiness](/pqc-readiness/) governance |
| **QTL Wallet pilots** | Banks, telcos, regulated wallet issuers | SIM-centric **key splitting** with UBC-patented anchoring—host apps orchestrate, UICC/eSIM holds trust anchor; sized for **PQC-ready** signing workflows |
| **SILMARILS / SILMARILS-MV engineering** | Permissioned ledger vendors, enterprise blockchain teams | Prototype integration, HotStuff-scale benchmarking, committee notarization policies |
| **Verifiable AI (SuccinctPQ)** | Model hosts under EU/US AI assurance pressure | **[SuccinctPQ](https://github.com/hassankhodaiemehr/SuccinctPQ)** architecture reviews, floating-point–faithful zk inference design, and co-engineering against the [2611.29188](https://arxiv.org/abs/2611.29188) protocol |

**End-user wallets** can expose PQ-Vault as **“quantum-safe vault accounts”**—balances live in contract-enforced custody; users see familiar transfer UX while backend keys meet PQ release rules. **Enterprise dashboards** add policy gates, multi-party approval, and audit logs tied to checkpoint certificates rather than long-lived ECDSA on hot paths.

## Why weaker markets make this urgent—not optional

Drawdowns tempt teams to **defer crypto modernization**. That is rational for discretionary R&D, but irrational for **already-leaked public keys** and for **multi-year consensus redesigns**. A 30% token price move does not delete an adversary’s archive of yesterday’s TLS or on-chain key material. Meanwhile, procurement signals ([cloud operator PQC statement](/news/2026-12-02-industry-joint-statement-pqc/), [Treasury task force themes](/news/2026-08-treasury-quantum-readiness-task-force/)) mean **counterparties will ask** for NIST-aligned roadmaps even when spot prices are down.

QTL’s response is to ship **paired layers**: **PQ-Vault** for public-chain survivability, **information-theoretic signatures** where committees are yours to design, **QTL Wallet** for edge signing, and **SuccinctPQ** where AI outputs must be provable without weight leakage.

## Next steps

1. Read the impossibility argument in [PQ-Vault](/news/2026-10-pq-vault-ethereum-custody/) before funding “PQC Ethereum” that ignores on-chain pubkeys.  
2. Run the [PQC readiness assessment](/pqc-readiness/) and attach **vault vs permissioned-ledger** decisions to the same executive timeline.  
3. [Contact QTL](/contact/) for a scoped workshop: treasury/custody, permissioned consensus, wallet pilot, or verifiable-AI architecture.

**Primary sources:** [PQ-Vault](https://arxiv.org/abs/2610.29230) · [SILMARILS-MV](https://arxiv.org/abs/2610.31814) · [SILMARILS](https://arxiv.org/abs/2605.03230) · [SuccinctPQ](https://github.com/hassankhodaiemehr/SuccinctPQ) · [arXiv:2611.29188](https://arxiv.org/abs/2611.29188)