---
title: "Anthropic’s Lattice Papers: A Galactic Quantum Algorithm, Not a Break of ML-KEM"
description: "Anthropic released four lattice papers and a Lean formalization, including a quasi-polynomial quantum algorithm for some Module-LWE instances. CIRG and Anthropic both say it does not threaten deployed ML-KEM or ML-DSA."
date: 2026-11-30
category: Research
source_name: Anthropic
source_title: "Four papers on lattices — anthropics/formal-math"
source_url: https://github.com/anthropics/formal-math/tree/main/lattices
excerpt: "The 30 November 2026 release is a real asymptotic result on structured lattices. Against NIST parameter sets the authors, and an independent review group, call the attack galactic. Keep migrating; do not treat ML-KEM as broken."
---

On **30 November 2026**, Anthropic published four papers on lattice problems, with a Lean 4 formalization, in [`anthropics/formal-math` under `lattices/`](https://github.com/anthropics/formal-math/tree/main/lattices). The repository states that the results “were discovered by an internal research Claude model” and that “the formalization was written by AI models.”

The same day Anthropic [said on X](https://x.com/AnthropicAI/status/2127538548119339339) that the papers are theoretical work on lattice cryptography, that they were shared in draft with outside cryptographers and the U.S. government, and that:

> The results do not have practical, real-world consequences for today’s security systems.

That sentence is the right headline. The mathematics underneath it is still worth reading carefully, because it is about the **structured lattices** that **ML-KEM** (FIPS 203) and **ML-DSA** (FIPS 204) rely on.

## What paper 1 actually claims

The lead paper is [*Galactic quasi-polynomial quantum algorithms for integral and module lattices*](https://github.com/anthropics/formal-math/blob/main/lattices/papers/01-quasi-polynomial-quantum-algorithms.pdf) (Anthropic, November 2026). Its abstract says the algorithms are **quantum**, with expected running time **quasi-polynomial in the rank over the integers** and polynomial in the input length, and then draws the operational line in the authors’ own words:

> The algorithms are galactic: the bounds on their running times are asymptotic, and the algorithms are not practical for the parameter sets of ML-KEM and ML-DSA.

Among the stated consequences, for module lattices of **polylogarithmic rank** over power-of-two cyclotomic rings Z[x]/(x^n+1):

- approximate **SVP**, **SIVP**, and **CVP** within a factor linear in the dimension;
- random instances of **search Module-LWE** with short secret and error, for suitable polynomial-size moduli, at all sufficiently large \(n\);
- for certain **NTRU** lattices modulo q with a key of norm below √q, recovery of the densest rank-one submodule, which contains the key.

The formalization’s own note matches the abstract. A representative Lean statement, `ModuleLWETheorem`, asserts a quantum program whose time bound has the shape 2^(c · rank^8 · (log2 n)^2) for large powers of two n, noise at least 1, and moduli in a stated range—and the README repeats: “The results are asymptotic, and the algorithms are not practical for the parameter sets of ML-KEM and ML-DSA.”

“Galactic” here is a technical insult, not a metaphor for a near-term attack. The algorithm can be asymptotically faster than exponential **along a scaling the standards do not use**, and still be useless on the keys that are deployed.

## Why NIST parameter sets sit outside the fast regime

The [Cryptography Incident Review Group](https://cirg.org/statements/1/) (CIRG), whose members Anthropic had briefed from **16 November**, published an initial assessment the day of the release. CIRG’s reading of the main claim:

- It is a **quantum, quasi-polynomial-time** algorithm for certain module-lattice problems, including some versions of Ring- and Module-LWE. Ignoring polynomial factors, CIRG writes the cost as n^(poly(k) log n) for module rank k and ring degree n, which is n^(O(log n)) at **fixed** rank.
- Anthropic reported **no improvement** in classical attacks on mainstream lattice systems of either flavor, and **no improvement** in quantum attacks on **unstructured** lattices. Other papers in the set, CIRG says, strengthen the case for unstructured-lattice cryptography.
- Applied to **ML-KEM** and **ML-DSA** today, the new algorithm “requires vastly more computation than the best previously known attacks,” which were already impractical. CIRG calls the scale **galactic**. Even \(2^{1000}\) quantum operations, CIRG writes, “would be far below its cost” for the smallest sets (**ML-KEM-512**, **ML-DSA-44**), under assumptions favorable to the attacker.
- The asymptotic speedup applies as the **degree n** grows. ML-KEM and ML-DSA raise security by increasing the **rank k** while keeping **n = 256** fixed. That is a different axis.

Anthropic’s public statement agrees on the engineering point: the asymptotic improvement appears only for key sizes “much larger than are used in reality”; at real sizes the method is “dramatically slower than the methods that already exist”; Anthropic “tested whether it could be extended to pose a practical threat to widely-deployed security schemes—it could not”; and the company “still believe[s] that ML-KEM and ML-DSA are two of the strongest public key algorithms available.” Anthropic does say the work **lowers its long-term confidence in structured lattices**, and that the other three papers **raise** its confidence in unstructured lattices.

The other three papers in the folder are reductions and equivalences (search SVP to SIS / LWE, a converse of the dual attack, and a classical public-key encryption result from approximate GapSVP). They are part of the same theoretical release. They are not a key-recovery demonstration against FIPS 203 or 204.

## Validity

| Statement | Verdict against the primary texts |
| --- | --- |
| Anthropic found a new quantum algorithm for some structured module-lattice problems, including certain Module-LWE instances | **Claimed in the paper and formalized.** Independent cryptographers should keep testing the proofs; CIRG treated the mathematics as a real asymptotic finding worth assessing. |
| Deployed ML-KEM or ML-DSA is broken | **No.** Anthropic, the paper abstract, the Lean README, and CIRG all say the attack is not practical on those parameter sets. |
| This is a classical break, or a factorization of RSA | **No.** The algorithm is quantum. It does not factor RSA moduli. It is a different story from the [RSA-2048 rumor](/news/2026-11-29-musk-rsa-2048-rumor-validity/). |
| Structured lattices are now as comfortable as they were in 2024 | **Weaker long-term confidence, not a present failure.** Anthropic says so explicitly. CIRG expects the attack to be improved and asks whether later improvements will actually reach NIST parameters. |
| Migration to PQC should pause | **No.** CIRG’s recommendation is to **continue** the transition. Delaying it leaves data on RSA and elliptic curves, which need far fewer quantum resources than this attack. CIRG also recommends the **highest parameter set an application can carry**, hybrids across different hardness assumptions, crypto-agility, and more standardized alternatives so structured lattices are not a monoculture. |

This is the second public AI-assisted lattice result of 2026 that QTL has covered, after the structural break that removed **HAWK** from NIST’s additional-signatures process. That case and this one do not have the same ending. HAWK’s designers confirmed a concrete security loss and withdrew. Here the standards’ authors of the assessment—the reviewing cryptographers, and Anthropic—say the NIST sets still stand.

## QTL perspective

Keep **ML-KEM**, **ML-DSA**, and **SLH-DSA** on the production roadmap. Prefer higher parameter sets where the product can afford them. Budget for **hybrids** and for the possibility that structured-lattice confidence erodes further, which is an argument for **algorithm agility** and for hash-based or other diverse signatures—not an argument to stay on RSA.

Track the Lean formalization the way we track other machine-written mathematics: a successful `lake build` checks a formal statement, and the repository itself says the reader must still judge whether those statements are the theorems in the PDF. The security conclusion does not wait on that debate. Nobody has exhibited an attack that recovers an ML-KEM-512 or ML-DSA-44 key.

**Primary sources:** [Anthropic, four lattice papers and Lean formalization](https://github.com/anthropics/formal-math/tree/main/lattices); [paper 1 PDF](https://github.com/anthropics/formal-math/blob/main/lattices/papers/01-quasi-polynomial-quantum-algorithms.pdf); [Anthropic’s 30 November statement on X](https://x.com/AnthropicAI/status/2127538548119339339); [CIRG initial assessment](https://cirg.org/statements/1/).
