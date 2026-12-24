---
layout: default
title: Anthropic Crypto-Notes, Classified
description: "QTL classification and significance guide to Anthropic's crypto-notes: 222 rough cryptography notes (000001–000222) on applied PQC, public-key foundations, crypto tools, and complexity — with verification caveats."
stylesheet: /assets/css/crypto-notes.css
script: /assets/js/crypto-notes.js
permalink: /anthropic-crypto-notes/
---

{% assign notes = site.data.crypto_notes %}

<div class="page-section" markdown="1">

<div class="page-banner-group">
  {% include page-banner-bg.html %}
  <div class="page-header reveal-target">
    <p class="section-eyebrow">Research briefing · 23 December 2026</p>
    <h1>Anthropic’s Crypto-Notes, Classified</h1>
    <p class="page-subtitle">
      A QTL reading guide to <a href="https://github.com/anthropics/crypto-notes/tree/main">anthropics/crypto-notes</a>:
      {{ notes | size }} notes (000001–000222) spanning applied post-quantum engineering, the foundations of
      public-key encryption, proofs about everyday cryptographic tools, and complexity theory — classified by
      theme and by significance for QTL’s work.
    </p>
  </div>
</div>

<div class="cn-stats reveal-target" role="group" aria-label="Crypto-notes at a glance">
  <div class="cn-stat"><strong>{{ notes | size }}</strong><span>notes classified (000001–000222)</span></div>
  <div class="cn-stat"><strong>16</strong><span>applied PQC &amp; verified-implementation notes (000001–000016)</span></div>
  <div class="cn-stat"><strong>76</strong><span>notes on what public-key encryption needs (000018–000093)</span></div>
  <div class="cn-stat"><strong>83</strong><span>complexity &amp; mathematics notes (000139–000221)</span></div>
  <div class="cn-stat"><strong>0</strong><span>peer-reviewed papers in the set — see the caveat below</span></div>
</div>

<div class="cn-warning reveal-target">
  <h2>Read this first: what these notes are — and are not</h2>
  <p>
    Anthropic describes the repository as <em>“rough notes and working ideas … presented ‘as is’, without warranty
    of any kind,”</em> shared to advance discussion. The notes are credited <em>“By Claude,”</em> most ship with
    Lean formalizations and PDFs, and the repository does not accept pull requests or issues. <strong>Nothing here
    is peer-reviewed, and a Lean build only checks the formal statement in the file — the reader still has to judge
    whether that statement is the claimed theorem.</strong> Several complexity notes claim results of a scale that,
    if independently verified, would be landmark (for example 000139, 000140 and 000142 below). Treat every such
    claim as <strong>unverified</strong> until independent cryptographers and complexity theorists have checked it.
    This page is a classification and reading guide, not an endorsement of any individual result.
  </p>
</div>

## How QTL classifies significance

We score each note on two independent axes:

- **QTL relevance** — *Direct* (usable in PQC engineering, custody, or assurance work today), *Foundational*
  (changes which assumptions or constructions the field can build on), *Contextual* (complexity and mathematics
  that bound what cryptography can hope for), or *Guide* (the index note itself).
- **Claim strength** — notes flagged **“Extraordinary claim”** in the index below assert, in their title, a
  resolution, refutation, undecidability result, or optimality bound for a named hard problem. The flag means
  *“verify before you cite,”* not “wrong” and not “true.”

The thematic grouping follows the repository’s own index (note 000017), extended with the sixteen applied notes
that precede it and the formal-methods coda (000222).

## The five groups

<div class="cn-grid">
  <article class="cn-card reveal-target">
    <span class="cn-badge">Direct</span><span class="cn-id">000001–000016</span>
    <h3>Applied PQC &amp; verified implementation</h3>
    <p>Threshold ML-DSA, fast ML-KEM/ML-DSA/FrodoKEM, a machine-code security proof for ML-DSA, standards
    transcribed into Lean, and a shared processor model. This is the only group an engineer can use this quarter —
    and the group closest to QTL’s PQ Smart Wallet, custody, and spec-checking work.</p>
  </article>
  <article class="cn-card reveal-target">
    <span class="cn-badge">Foundational</span><span class="cn-id">000018–000093</span>
    <h3>What public-key encryption needs</h3>
    <p>Public-key encryption and key agreement from minimal or unusual assumptions — three XORs, LPN variants,
    code equivalence, shallow ciphers — plus reductions linking LPN, LWE, decoding, and MinRank. If sound, these
    widen the assumption base underneath post-quantum designs; most schemes are far too large to run.</p>
  </article>
  <article class="cn-card reveal-target">
    <span class="cn-badge">Foundational</span><span class="cn-id">000094–000138</span>
    <h3>Proofs about the standard tools</h3>
    <p>Quantum-era bounds for the SHA-3 sponge, hash collisions, Feistel/Luby–Rackoff, secret sharing, oblivious
    transfer, and obfuscation. These sharpen — or, in flagged cases, overturn — the security statements that
    deployed protocols quietly rely on.</p>
  </article>
  <article class="cn-card reveal-target">
    <span class="cn-badge">Contextual</span><span class="cn-id">000139–000221</span>
    <h3>What is hard to compute, and what is not</h3>
    <p>Circuit and proof complexity, undecidability, coding theory, extractors, and combinatorics. Individually
    remote from deployment; collectively they decide which hardness assumptions can exist at all. This group
    carries the highest density of extraordinary claims.</p>
  </article>
  <article class="cn-card reveal-target">
    <span class="cn-badge">Guide</span><span class="cn-id">000017 · 000222</span>
    <h3>Index &amp; formal-methods bridge</h3>
    <p>000017 is the repository’s own map of notes 000018–000221. 000222 checks the notes’ home-grown security-game
    models against the established VCVio Lean library — a useful audit of how much of the formal apparatus is
    standard and how much is bespoke.</p>
  </article>
</div>

## Highlights: the notes that matter most, if they hold

“Significance” here is conditional throughout: it is the significance the result *would* have if the proof
survives independent checking.

<div class="cn-grid">
  <article class="cn-card reveal-target"><span class="cn-id">000001</span><h3>Threshold ML-DSA</h3><p>Maps 35 designs for threshold signing that outputs an ordinary FIPS 204 signature at ML-DSA-65, with Rust code and benchmarks. Directly relevant to PQ custody and QTL’s wallet work, where splitting an ML-DSA key without changing the verifier is the open engineering problem.</p></article>
  <article class="cn-card reveal-target"><span class="cn-id">000003</span><h3>Fast ML-KEM, ML-DSA and SHA-3</h3><p>Vectorized implementations for AVX2/AVX-512 and Neon. Performance work like this decides whether NIST parameter sets — especially ML-DSA-87 and ML-KEM-1024 — fit real latency and HSM budgets.</p></article>
  <article class="cn-card reveal-target"><span class="cn-id">000007</span><h3>ML-DSA with a security proof on the machine code</h3><p>A Lean forgery proof stated over the actual x86-64/AArch64 binaries, on the shared processor model of 000015. If the model and proof hold, this is the shape of assurance that regulated and government migrations will eventually demand: proof about shipped bytes, not about pseudocode.</p></article>
  <article class="cn-card reveal-target"><span class="cn-id">000014</span><h3>Cryptographic standards in Lean, clause by clause</h3><p>A reusable library of FIPS-style specifications transcribed so theorems can be stated against the standard itself. This is the missing substrate for checking code against an approved spec — the exact task QTL is asked about in government migration programs.</p></article>
  <article class="cn-card reveal-target"><span class="cn-id">000018</span><h3>Public-key encryption from three XORs and an AND gate</h3><p>Claims PKE from hardness of inverting Goldreich’s function, using structure a random oracle lacks — a direct answer to the Impagliazzo–Rudich barrier. A foundational result for Minicrypt if sound; utterly impractical as a scheme.</p></article>
  <article class="cn-card reveal-target"><span class="cn-id">000030</span><h3>Leveled FHE from sparse LPN</h3><p>Fully homomorphic encryption from a sparse learning-parity-with-noise assumption would diversify FHE away from lattice-only foundations. High value if the proof and parameters survive scrutiny.</p></article>
  <article class="cn-card reveal-target"><span class="cn-id">000055 / 000056 / 000063</span><h3>LPN ↔ LWE reduction toolkit</h3><p>Reductions connecting LPN, decoding, and LWE tie the security of code-based and lattice-based PQC closer together. For migration planning, tighter reduction webs mean confidence (or failure) propagates across algorithm families instead of staying siloed.</p></article>
  <article class="cn-card reveal-target"><span class="cn-id">000094</span><h3>The sponge is a random oracle up to the quantum collision attack</h3><p>Quantifies how far SHA-3’s sponge can be treated as a random oracle against quantum queries (≈2<sup>167</sup> at SHA3-256 size, against a ≈2<sup>171</sup> known attack). Hash functions sit inside every PQC signature and KEM; their quantum indifferentiability bounds are load-bearing.</p></article>
  <article class="cn-card reveal-target"><span class="cn-id">000139</span><h3>P does not have circuits of linear size</h3><p><span class="cn-badge cn-badge--extra">Extraordinary claim</span> A superlinear circuit lower bound for an explicit problem in P would be a landmark in complexity theory after decades near 3<em>n</em>. Verify before citing, anywhere.</p></article>
  <article class="cn-card reveal-target"><span class="cn-id">000140</span><h3>A proof of the Aaronson–Ambainis conjecture</h3><p><span class="cn-badge cn-badge--extra">Extraordinary claim</span> Would settle how much quantum speed-up oracle problems can give. The note itself records that another researcher reached the same result by the same main steps — the kind of convergence signal worth tracking.</p></article>
  <article class="cn-card reveal-target"><span class="cn-id">000202</span><h3>Random linear codes: optimal list size and alphabet at once</h3><p>Coding theory is QTL’s home ground: list-decodable codes underpin code-based cryptography and the error-correction side of our research. A simultaneous optimality result, if sound, cleans up a long-standing trade-off.</p></article>
  <article class="cn-card reveal-target"><span class="cn-id">000222</span><h3>Security games against VCVio</h3><p>Bridges the notes’ custom game models to the peer-developed VCVio library and its EUF-CMA experiment. This is how a reader can tell which of the earlier “proofs” are stated in standard games and which rest on bespoke definitions.</p></article>
</div>

## What this means for QTL’s agenda

- **Custody and wallets.** Notes 000001, 000006, 000008 and 000010 are a design catalogue for threshold PQ
  signing with unmodified verifiers — the constraint that governs PQ Smart Wallet and PQ-Vault-style custody.
- **Assurance for regulated migration.** 000014 + 000015 + 000007 sketch an end-to-end verified stack
  (specification → processor model → binary). That is the credible long-term answer to “how do you check code
  changes against an approved spec,” beyond today’s test-vector and review practice.
- **Assumption diversity.** The LPN/LWE/code-equivalence reduction web (000035–000093) argues for hybrids across
  hardness families and for keeping code-based options alive, rather than a structured-lattice monoculture.
- **Nothing here changes deployment guidance today.** Keep ML-KEM, ML-DSA and SLH-DSA on the roadmap. No note in
  this set is a practical break of a NIST parameter set, and none has passed peer review.

## Interactive classification explorer

**Click any note** to open its summary of findings and its importance for QTL. Filter by group, relevance,
or minimum QTL importance (1–5), search titles *and* summaries, isolate extraordinary claims, or re-sort
the list. QTL importance is QTL's rating: **5** = act/review now for our engineering or assurance work,
**4** = high relevance to a QTL research/service line, **3** = foundational watch item, **2** = contextual.

<p class="cn-count" id="cn-count" aria-live="polite"></p>
<div class="cn-controls reveal-target" role="group" aria-label="Filter notes by group">
  <button type="button" class="filter-btn active" data-cn-filter="all">All</button>
  <button type="button" class="filter-btn" data-cn-filter="applied">Applied PQC</button>
  <button type="button" class="filter-btn" data-cn-filter="foundations">PKE foundations</button>
  <button type="button" class="filter-btn" data-cn-filter="tools">Standard tools</button>
  <button type="button" class="filter-btn" data-cn-filter="complexity">Complexity &amp; math</button>
  <button type="button" class="filter-btn" data-cn-filter="formal">Formal bridge</button>
  <button type="button" class="filter-btn" data-cn-filter="guide">Index</button>
</div>
<div class="cn-controls reveal-target" role="group" aria-label="Filter and sort notes">
  <input type="search" id="cn-search" placeholder="Search titles, summaries, tags — e.g. ML-DSA, LPN, sponge, undecidable…" aria-label="Search notes">
  <select id="cn-relevance" aria-label="Filter by QTL relevance">
    <option value="all">Relevance: all</option>
    <option value="Direct">Direct</option>
    <option value="Foundational">Foundational</option>
    <option value="Contextual">Contextual</option>
    <option value="Guide">Guide</option>
  </select>
  <select id="cn-importance" aria-label="Filter by minimum QTL importance">
    <option value="0">QTL importance: all</option>
    <option value="5">Importance 5 only</option>
    <option value="4">Importance 4+</option>
    <option value="3">Importance 3+</option>
  </select>
  <select id="cn-sort" aria-label="Sort notes">
    <option value="number">Sort: note number</option>
    <option value="importance">Sort: QTL importance (high → low)</option>
    <option value="title">Sort: title A–Z</option>
  </select>
  <label class="cn-check"><input type="checkbox" id="cn-extra"> Extraordinary claims only</label>
  <button type="button" class="filter-btn" id="cn-reset">Reset</button>
</div>

<div class="cn-list" id="cn-list">
  {% for note in notes %}
  <article class="cn-item" data-cn-item data-category="{{ note.category }}" data-relevance="{{ note.relevance }}" data-importance="{{ note.importance }}" data-extra="{{ note.extraordinary }}" data-id="{{ note.id }}" data-title="{{ note.title | downcase }}">
    <button type="button" class="cn-item-head" data-cn-toggle aria-expanded="false">
      <span class="cn-id">{{ note.id }}</span>
      <span class="cn-item-title">{{ note.title }}</span>
      <span class="cn-dots" title="QTL importance {{ note.importance }}/5" aria-label="QTL importance {{ note.importance }} of 5">{% for i in (1..5) %}<span class="cn-dot{% if i <= note.importance %} cn-dot--on{% endif %}"></span>{% endfor %}</span>
      <span class="cn-item-meta">{{ note.relevance }}{% if note.extraordinary %} · <span class="cn-badge cn-badge--extra">Extraordinary claim</span>{% endif %}</span>
      <span class="cn-chevron" aria-hidden="true">▸</span>
    </button>
    <div class="cn-detail" hidden>
      <p class="cn-detail-meta"><strong>Group:</strong> {{ note.category_label }} · <strong>QTL relevance:</strong> {{ note.relevance }} · <strong>QTL importance:</strong> {{ note.importance }}/5{% if note.tags.size > 0 %} · <strong>Topics:</strong> {{ note.tags | join: ", " }}{% endif %}</p>
      <h4>Summary of findings</h4>
      <p>{{ note.summary }}</p>
      <h4>Importance for QTL</h4>
      <p>{{ note.qtl_importance }}</p>
      <p><a href="{{ note.url }}">Open note {{ note.id }} on GitHub →</a>{% if note.extraordinary %} · <em>Extraordinary claim — verify independently before citing.</em>{% endif %}</p>
    </div>
  </article>
  {% endfor %}
</div>
<p class="cn-empty" id="cn-empty" hidden>No notes match those filters. <button type="button" class="filter-btn" id="cn-reset2">Reset filters</button></p>

## Method and limits of this classification

Titles and numbering are taken verbatim from the repository’s own index (note 000017, covering 000018–000221),
from each applied note’s README heading (000001–000016), and from 000222. Group boundaries are the repository’s.
Each “Summary of findings” in the explorer is extracted from that note’s own README opening (lightly trimmed);
each “Importance for QTL” rating (1–5) and text, the QTL relevance class, topic tags, and the “Extraordinary
claim” flag are QTL’s — curated for the applied group and assigned from title and theme for the rest. **QTL has not independently verified any proof in this set.** Before relying on a
note, read its `SOUNDNESS.md` and Lean coverage statement, and look for independent confirmation — the same
discipline we applied to Anthropic’s November 2026 lattice release in our
[validity assessment](/news/2026-11-30-anthropic-galactic-quantum-algorithms-lattices/).

**Primary source:** [anthropics/crypto-notes](https://github.com/anthropics/crypto-notes/tree/main) (MIT / CC0 1.0).
Repository README quote and note summaries are Anthropic’s/Claude’s; classification, highlights, and significance
judgements are QTL’s.

<div class="page-cta reveal-target">
  <p>Want a guided walk-through of the notes that affect your migration or custody roadmap?</p>
  <a href="/contact/" class="hero-button">Schedule a Consultation</a>
</div>

</div>
