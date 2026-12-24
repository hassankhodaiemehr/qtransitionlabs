---
title: "Quantinuum Reports Real-Time Decoding and Universal Logic on a High-Rate Code"
description: "On 2 December 2026 Quantinuum reported a fault-tolerant universal gate set on Bring’s code, addressable non-Clifford operations, and real-time GPU decoding on its Helios system. The result is a company demonstration of logical operations, not a cryptographically relevant quantum computer."
date: 2026-12-02
category: Industry
source_name: Quantinuum
source_title: "Quantinuum Demonstrates Real-Time Decoding with Universal Logic"
source_url: https://www.quantinuum.com/blog/quantinuum-demonstrates-real-time-decoding-with-universal-logic
excerpt: "Helios encoded eight logical qubits in a 30-physical-qubit block and decoded adaptive logical circuits in real time with an NVIDIA GPU. That advances the fault-tolerance roadmap. It does not change today’s migration advice for RSA, elliptic curves, or NIST post-quantum standards."
---

On **2 December 2026**, Quantinuum published a [technical account](https://www.quantinuum.com/blog/quantinuum-demonstrates-real-time-decoding-with-universal-logic) of experiments on its Helios trapped-ion system. The company describes three results:

- a universal fault-tolerant gate set using **Bring’s code**, a high-rate QLDPC code written `[[30,8,3]]`, which encodes eight logical qubits in 30 physical qubits;
- addressable non-Clifford operations, including an encoded Toffoli gate, using state injection and lattice surgery with a Steane-code resource;
- **real-time correlated decoding** on an NVIDIA GPU connected through NVQLink, including the feed-forward decisions required by non-Clifford teleportation.

Quantinuum says the decoder stayed within Helios timing requirements, and that the company regards this as the most complex real-time decoding task demonstrated to date. Those are the company’s claims about its own experiment. The post also restates Quantinuum’s target of a universal fault-tolerant machine, Apollo, in **2029**.

## Why this matters, and what it does not show

High-rate codes matter because physical qubits are scarce. Real-time decoding matters because a fault-tolerant computer cannot pause a logical circuit while a slow classical decoder catches up. A demonstration of both on hardware is relevant to the long-run quantum threat timeline.

It is not a demonstration of Shor’s algorithm at cryptographic sizes, and it is not evidence that ML-KEM or ML-DSA parameters need to change. Migration planning should treat this as progress in error correction, then keep the cryptographic inventory and the NIST standards on the near-term schedule.

**Primary source:** [Quantinuum, 2 December 2026](https://www.quantinuum.com/blog/quantinuum-demonstrates-real-time-decoding-with-universal-logic).
