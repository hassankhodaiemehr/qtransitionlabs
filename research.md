---
layout: default
title: Research
description: Peer-reviewed publications in post-quantum cryptography, blockchain security, and quantum-resilient systems.
script: /assets/js/research.js
stylesheet: /assets/css/research.css
permalink: /research/
---

<div class="research-page">

<section class="research-areas-section" aria-labelledby="research-areas-heading">
  <h2 id="research-areas-heading" class="research-areas-title">Research Areas</h2>

  <div class="research-areas-list">

    <article class="research-card">
      <div class="research-icon" aria-hidden="true">🔐</div>
      <h3>Lattice‑Based Cryptography</h3>
      <p>Design and analysis of module‑LWE/LWR schemes, signatures, and efficient implementations.</p>
    </article>

    <article class="research-card">
      <div class="research-icon" aria-hidden="true">🛡️</div>
      <h3>PQC Implementation Security</h3>
      <p>Side‑channel resistance, fault‑injection hardening, and secure deployment of NIST PQC.</p>
    </article>

    <article class="research-card">
      <div class="research-icon" aria-hidden="true">⚛️</div>
      <h3>Hybrid Classical–Quantum Protocols</h3>
      <p>Forward‑secure communication using combined classical and quantum primitives.</p>
    </article>

    <article class="research-card">
      <div class="research-icon" aria-hidden="true">⛓️</div>
      <h3>Quantum‑Safe Blockchain Consensus</h3>
      <p>PQC‑ready consensus, signature migration, and secure wallet architectures.</p>
    </article>

    <article class="research-card">
      <div class="research-icon" aria-hidden="true">🤖</div>
      <h3>AI‑Assisted Cryptographic Analysis</h3>
      <p>ML‑driven detection of protocol weaknesses and cryptographic misconfigurations.</p>
    </article>

    <article class="research-card">
      <div class="research-icon" aria-hidden="true">🔗</div>
      <h3>Secure Multiparty Computation</h3>
      <p>Efficient MPC, threshold crypto, and privacy‑preserving computation frameworks.</p>
    </article>

    <article class="research-card">
      <div class="research-icon" aria-hidden="true">🧩</div>
      <h3>Zero‑Knowledge Proof Systems</h3>
      <p>Design and optimization of SNARKs, STARKs, and PQ‑secure proof systems.</p>
    </article>

  </div>
</section>

<section class="research-pubs-section" aria-labelledby="publications-heading">
  <header class="research-pubs-header">
    <h1 id="publications-heading">Publications</h1>
    <p>Peer‑reviewed research in post‑quantum cryptography, blockchain security, and quantum‑resilient systems.</p>
  </header>

  {% assign pubs = site.data.publications %}
  {% assign pub_count_surveys = 0 %}
  {% assign pub_count_pqc_sig = 0 %}
  {% assign pub_count_blockchain = 0 %}
  {% for pub in pubs %}
    {% if pub.tags contains 'surveys' %}{% assign pub_count_surveys = pub_count_surveys | plus: 1 %}{% endif %}
    {% if pub.tags contains 'pqc' or pub.tags contains 'signatures' %}{% assign pub_count_pqc_sig = pub_count_pqc_sig | plus: 1 %}{% endif %}
    {% if pub.tags contains 'blockchain' %}{% assign pub_count_blockchain = pub_count_blockchain | plus: 1 %}{% endif %}
  {% endfor %}

  <div class="metrics-panel">
    <div class="metric-box">
      <div class="metric-value">{{ pubs | size }}</div>
      <div class="metric-label">Publications</div>
    </div>
    <div class="metric-box">
      <div class="metric-value">{{ pub_count_surveys }}</div>
      <div class="metric-label">Surveys</div>
    </div>
    <div class="metric-box">
      <div class="metric-value">{{ pub_count_pqc_sig }}</div>
      <div class="metric-label">PQC / Signatures</div>
    </div>
    <div class="metric-box">
      <div class="metric-value">{{ pub_count_blockchain }}</div>
      <div class="metric-label">Blockchain</div>
    </div>
  </div>

  <div class="filter-bar" role="group" aria-label="Filter publications">
    <button type="button" class="filter-btn active" data-filter="all">All</button>
    <button type="button" class="filter-btn" data-filter="pqc">PQC</button>
    <button type="button" class="filter-btn" data-filter="signatures">Signatures</button>
    <button type="button" class="filter-btn" data-filter="blockchain">Blockchain</button>
    <button type="button" class="filter-btn" data-filter="surveys">Surveys</button>
  </div>

  <div class="timeline">
    {% for pub in pubs %}
    {% include publication-item.html pub=pub %}
    {% endfor %}
  </div>

  <h2 id="briefings-heading" style="margin-top:3rem;">Research Briefings</h2>
  <ul>
    <li><a href="/news/2026-11-30-anthropic-galactic-quantum-algorithms-lattices/">SEACheck and Lunara (2026)</a>: validity assessment and response to Anthropic's November 2026 quantum-algorithms lattice release.</li>
    <li><a href="/news/2026-12-23-anthropic-crypto-notes-classified/">Anthropic's Crypto-Notes, Classified (2026)</a>: News briefing and interactive explorer for Anthropic's 222 rough cryptography notes (000001–000222) — classified by theme and QTL relevance, with per-note findings, importance ratings, and verification caveats. Full reading guide: <a href="/anthropic-crypto-notes/">/anthropic-crypto-notes/</a>.</li>
    <li><a href="https://arxiv.org/abs/2612.27233">On the Low-Noise Quantum Capacity of the Depolarizing Channel (arXiv:2612.27233)</a>: low-noise hashing results for the qubit depolarizing channel. The paper does not settle the capacity; it proves hashing converses for broad input classes and reduces the remaining case to one inequality.</li>
    <li><a href="https://arxiv.org/abs/2612.25424">Auditing Backdoors in Quantum Learning Models (arXiv:2612.25424)</a>: when a buyer of a quantum learning model can detect a planted backdoor from queries or copies of the delivered state, and why a contract should fix the delivered state as well as the predictions.</li>
  </ul>

  <div class="research-cta">
    <a href="/contact/" class="hero-button">Discuss a Research Collaboration</a>
  </div>

</section>

</div>
