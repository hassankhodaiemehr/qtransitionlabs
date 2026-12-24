---
title: "Two New QTL Preprints: Depolarizing-Channel Capacity, and Auditing Quantum Learning Models"
description: "On 15 December 2026 QTL posted two arXiv preprints: partial results on whether hashing is the quantum capacity of the low-noise depolarizing channel, and a study of when a buyer can detect a backdoor in a quantum learning model."
date: 2026-12-15
category: Research
source_name: arXiv
source_title: "arXiv:2612.27233 and arXiv:2612.25424"
source_url: https://arxiv.org/abs/2612.27233
excerpt: "Neither preprint is a product claim. The capacity paper leaves the low-noise hashing conjecture open. The backdoor paper shows that query access alone is not enough, and that a contract should specify the delivered quantum state."
---

On **15 December 2026**, two QTL preprints appeared on arXiv. Both are authored by Hassan Khodaiemehr and Chen Feng. They are research papers, not deployment advisories.

## Low-noise quantum capacity of the depolarizing channel

[*On the Low-Noise Quantum Capacity of the Depolarizing Channel*](https://arxiv.org/abs/2612.27233) ([PDF](https://arxiv.org/pdf/2612.27233)) studies the qubit depolarizing channel. Its quantum capacity is known to vanish for error probability at least `1/4`, and is not known at any smaller positive noise level. At low noise, the hashing rate is the natural candidate.

The paper **does not resolve** the conjecture that hashing equals capacity throughout some low-noise interval. It proves that, up to a threshold near `0.1838`, the maximally mixed input is a strict local maximizer of coherent information at every block length, and that hashing is beaten on finite blocks between that threshold and the hashing threshold. It also proves converses for broad classes of stabilizer, CSS, and related code states in stated noise ranges, and reduces the full conjecture to one inequality. Two uniform strengthenings that would have closed the argument are shown to be false.

## Auditing backdoors in quantum learning models

[*Auditing Backdoors in Quantum Learning Models with Queries and State Copies*](https://arxiv.org/abs/2612.25424) ([PDF](https://arxiv.org/pdf/2612.25424)) asks when a buyer can detect a planted backdoor, either by querying the model or by measuring copies of the quantum state the model uses.

For a quantum Fourier-feature model, detectability depends on the **phases** of the delivered state, which the model’s predictions do not use. If the provider applies one shared pseudorandom phase function, a lattice backdoor can remain undetectable. If the specification fixes a public reference state, projection onto that state rejects backdoored copies with probability at least `1 − 2β` per copy, up to explicit errors, whatever phases were delivered. The paper extends the comparison to a Havlíček feature map and a discrete-logarithm kernel, and shows that signature-based backdoors remain hidden from query-only auditors.

The procurement lesson in the paper is direct: specify the delivered state, not only the predictions.

**Primary sources:** [arXiv:2612.27233](https://arxiv.org/abs/2612.27233); [arXiv:2612.25424](https://arxiv.org/abs/2612.25424). Both papers are listed on the [Research](/research/) page.
