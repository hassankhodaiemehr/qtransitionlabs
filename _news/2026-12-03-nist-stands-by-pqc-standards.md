---
title: "NIST Stands by Its Post-Quantum Standards and Promises a Faster Deprecation Timeline"
description: "On 3 December 2026 NIST said it remains confident in its post-quantum cryptography standards after assessing Anthropic’s reported results, urged organizations to accelerate migration, and said it will soon publish a more aggressive timeline for retiring quantum-vulnerable algorithms."
date: 2026-12-03
category: Policy
source_name: NIST
source_title: "NIST Statement on Implications of Recent Research on Cryptographic Security"
source_url: https://www.nist.gov/pqc/nist-statement-implications-recent-research-cryptographic-security
excerpt: "NIST did not withdraw ML-KEM, ML-DSA, or SLH-DSA. It asked for faster migration and said a revised deprecation timeline for today’s quantum-vulnerable standards is coming. As of this briefing, that revised timeline has not been published."
---

On **3 December 2026**, NIST published a [statement on recent research and cryptographic security](https://www.nist.gov/pqc/nist-statement-implications-recent-research-cryptographic-security). The statement follows Anthropic’s late-November lattice papers and the NSA advisory of 2 December. It is short, and the operational content is in four sentences.

NIST says it “has assessed the recent research results reported by Anthropic and remains confident in the security of our post-quantum cryptography standards.” That is a standards judgment, not a claim that every related preprint has been independently checked. It does mean NIST is not treating those reports as a reason to pause ML-KEM, ML-DSA, or SLH-DSA.

NIST then asks the private and public sectors for two actions, “with both urgency and care”:

1. **Accelerate** the planned transition to post-quantum cryptography, starting with high-risk and critical systems.
2. **Re-evaluate** how long quantum-vulnerable encryption algorithms and standards remain adequate, because advances in what NIST calls SI are producing more capable analytic tools.

NIST says it is assessing those quantum-vulnerable standards and “will soon release a revised and more aggressive deprecation timeline that emphasizes PQC deployment.” The 3 December statement does **not** publish new years. Until a revised timeline appears, organizations should not invent one from secondary coverage.

## QTL reading

Keep the migration on the NIST standards. Do not wait for the promised deprecation revision before inventorying public-key dependencies, preferring higher parameter sets where the product can carry them, and putting crypto-agility into procurement. A promised timeline is a signal that the current retirement dates may move earlier. It is not itself a new compliance date.

**Primary source:** [NIST, 3 December 2026](https://www.nist.gov/pqc/nist-statement-implications-recent-research-cryptographic-security). Related QTL notes: [NSA’s 2 December advisory](/news/2026-12-02-nsa-immediate-actions-cnsa-2/) and [Anthropic’s lattice papers](/news/2026-11-30-anthropic-galactic-quantum-algorithms-lattices/).
