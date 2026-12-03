---
title: "NSA Tells National Security Systems to Accelerate CNSA 2.0 Now"
description: "On 2 December 2026 NSA published Cybersecurity Advisory PP-26-4956, Immediate Actions to Push Toward Post-Quantum. It does not move the CNSA 2.0 dates. It tells NSS owners, operators, and vendors to inventory, upgrade TLS and trust anchors, and specify CNSA 2.0 in acquisitions immediately."
date: 2026-12-02
category: Policy
source_name: National Security Agency
source_title: "Immediate Actions to Push Toward Post-Quantum (PP-26-4956)"
source_url: https://media.defense.gov/2026/Dec/01/2004039413/-1/-1/0/CSA_Immediate_Actions_Push_Toward_PQC.PDF
excerpt: "NSA’s December advisory orders six near-term actions for National Security Systems and the Defense Industrial Base. New commercial NSS must support CNSA 2.0 algorithms from 2027; equipment that cannot is to be phased out by 2030."
---

On **2 December 2026**, the National Security Agency told National Security Systems (NSS) owners, operators, and vendors to **immediately accelerate** the move to post-quantum cryptography. The same day it published Cybersecurity Advisory **PP-26-4956**, [*Immediate Actions to Push Toward Post-Quantum*](https://media.defense.gov/2026/Dec/01/2004039413/-1/-1/0/CSA_Immediate_Actions_Push_Toward_PQC.PDF) (Version 1.0, December 2026).

The [press release](https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662430/nsa-advises-immediate-transition-to-post-quantum-cryptography-to-protect-nation/) gives two reasons for the urgency. Adversaries are already collecting ciphertext to decrypt later. Separately, “frontier SI companies have engaged with the U.S. government to responsibly disclose recent discoveries that impact the security of some cryptographic systems currently in use.” NSA does not name those discoveries or the systems. The advisory’s purpose statement says the document supports NSA’s cybersecurity and **super intelligence (SI)** missions, and that it may be shared beyond NSS, the Department of War, and the Defense Industrial Base.

This advisory does **not** replace **CNSS Policy 15** or change the CNSA 2.0 calendar NSA restated on **1 October 2026**: starting in **2027**, all **new commercial NSS** must be capable of supporting quantum-resistant algorithms, and legacy equipment that cannot support them is to be **phased out by 2030**. PP-26-4956 is the near-term work list under [Executive Order 14412](/news/2026-10-28-federal-pqc-migration-plan-deadline/).

## What CNSA 2.0 requires

For NSS, “PQC” in this advisory means **Commercial National Security Algorithm Suite 2.0**, not an open menu of NIST parameter sets. The appendix of PP-26-4956, drawn from CNSS Policy 15 (March 2025), sets:

| Use | Algorithm | Parameter |
| --- | --- | --- |
| Symmetric encryption | AES (FIPS 197) | **256-bit** keys at all classification levels |
| Key establishment | ML-KEM (FIPS 203) | **ML-KEM-1024** at all classification levels |
| Digital signatures, including firmware and software | ML-DSA (FIPS 204) | **ML-DSA-87** at all classification levels |
| Hashing | SHA-2 (FIPS 180-4) | **SHA-384** or **SHA-512** |
| Firmware and software signing (specific applications) | LMS and XMSS (NIST SP 800-208) | All approved parameters; **LMS SHA-256/192** is recommended |
| Hardware integrity only | SHA-3 (FIPS 202) | SHA3-384 or SHA3-512, internal hardware functions such as boot checks |

CNSA 1.0 remains the interim classical profile where a product cannot yet run CNSA 2.0: AES-256, ECDH and ECDSA on **P-384**, SHA-384, and RSA or finite-field Diffie–Hellman with at least a **3072-bit** modulus. The advisory tells operators to flag anything outside both suites, including DSA, curves other than P-384 or P-521, EdDSA, deprecated Diffie–Hellman groups, and pairing-based cryptography.

## The six actions

NSA ordered the steps so the widest-reach changes come first.

1. **Inventory** TLS, IPsec, SSH, PKI, code signing, Wi-Fi, and identity credentials. Record the algorithm for key establishment, signatures, and certificates. Flag long-lived data on mission-critical, internet-facing, or widely depended-on systems. List product, patch level, owner, and where the algorithm is used.
2. **Move TLS to 1.3** with PQC settings where they exist, otherwise the strongest approved classical options. Hybrid key exchange, if required, follows **RFC 10024**. Where TLS 1.3 is impossible, use TLS 1.2 under CNSA 1.0. Drop weaker curves and deprecated DH groups.
3. **Stand up PQC certificate authorities and roots of trust**, or engage the provider who runs them. When roots are updated, verify RSA-3072 or P-384 as the base size (RSA-2048 only where legacy support still forces it).
4. **Reissue certificates and re-sign** software, firmware, and updates with approved and post-quantum algorithms as new hardware allows. Install vendor packages so devices will recognize the new signatures. Remove old trust anchors.
5. **Apply updates that turn PQC on**, test them, and then configure the product to the approved profile only. NSA’s line is explicit: do not leave non-PQC defaults in place. Products with no update go to the vendor-readiness question set.
6. **Triage what cannot move.** For each leftover system, write the product, the algorithm, the mission impact, and the path (plan of action and milestones, hardware refresh, or both). Isolate it where practical, and deploy live detection for weak cryptography still on the wire.

The press release adds a procurement rule that sits beside those six steps: specify **CNSA 2.0** in acquisitions, prefer products that are validated for it, and treat **firmware signatures and hardware roots of trust** as urgent because they often cannot be changed after the device is bought. Systems also need spare processing power, memory, and protocol capacity so a later algorithm swap is possible. Quantum-vulnerable systems must be tracked and reported under whatever requirement already applies to that organization.

## What this is, and what it is not

| Reading | What the documents support |
| --- | --- |
| NSS, Defense Industrial Base suppliers, and vendors selling into them have a new near-term task list | **Yes.** Inventory, TLS 1.3, PQC CAs, re-signing, updates, and a mitigation plan for everything else. |
| CNSA 2.0 for new commercial NSS begins in 2027, and non-upgradable legacy equipment is out by 2030 | **Yes.** That calendar is CNSS Policy 15, restated by NSA on 1 October 2026. This advisory does not slip it or pull it forward. |
| ML-KEM-512 or ML-DSA-44 satisfies CNSA 2.0 | **No.** The suite in the appendix is **ML-KEM-1024** and **ML-DSA-87** for general use. |
| NSA has published a break of a named deployed algorithm | **No.** The press release refers to responsible disclosures and to harvest-now-decrypt-later. It does not exhibit factors, keys, or a practical attack. |
| Civilian agencies can ignore it because OMB M-26-15 is their memo | **Partly.** M-26-15 still governs the civilian federal schedule. Vendors, contractors, and anyone in the NSS or DIB supply chain inherit PP-26-4956 directly, and the six actions match what a serious inventory already has to do under M-26-15. |

## QTL perspective

Treat PP-26-4956 as the operational checklist under deadlines that were already public. The new pressure is on **firmware, roots of trust, and acquisition language**, not on a surprise change of algorithm. Programs that standardized on the smaller ML-KEM and ML-DSA parameter sets for performance need a separate answer for NSS: CNSA 2.0 does not accept those sizes for general use.

The same day, Amazon, Anthropic, Apple, Cloudflare, Google, Microsoft, OpenAI, and Oracle published a [joint statement](/news/2026-12-02-industry-joint-statement-pqc/) supporting U.S. guidance to move to the NIST PQC standards and to accelerate that migration across the internet.

Quantum Transition Labs reads the unnamed “recent discoveries” as a reason to keep the research intake current, including the [lattice papers released the same week](/news/2026-11-30-anthropic-galactic-quantum-algorithms-lattices/). The required response is the one NSA wrote down: inventory, TLS and PKI upgrades, CNSA 2.0 in new buys, and a hardware-refresh plan for anything that cannot be patched.

**Primary sources:** [PP-26-4956 (PDF)](https://media.defense.gov/2026/Dec/01/2004039413/-1/-1/0/CSA_Immediate_Actions_Push_Toward_PQC.PDF); [NSA press release, 2 December 2026](https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662430/nsa-advises-immediate-transition-to-post-quantum-cryptography-to-protect-nation/); [NSA announcement of the 2027 / 2030 NSS timeline, 1 October 2026](https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4615285/nsa-announces-post-quantum-cryptography-measures-to-safeguard-national-security/).
