---
layout: default
title: PQ Smart Wallet
description: Research prototype—ERC-4337 Ethereum smart account secured only by ML-DSA (FIPS 204), implementing PQ-Vault custody ideas without an L1 hard fork.
stylesheet: /assets/css/wallet.css
permalink: /pq-smart-wallet/
---

<div class="page-section wallet-page">

<div class="page-banner-group">
  {% include page-banner-bg.html %}
  <div class="page-header reveal-target">
    <p class="wallet-eyebrow">Research prototype</p>
    <h1>PQ Smart Wallet</h1>
    <p class="page-subtitle">
      From <a href="https://arxiv.org/abs/2610.29230">PQ-Vault</a> to a working <strong>quantum-safe Ethereum smart account</strong>—ML-DSA only, no ECDSA escape hatches, tested end to end on a local chain.
    </p>
  </div>
</div>

<section class="wallet-intro reveal-target" aria-labelledby="pqsw-intro-heading">
  <h2 id="pqsw-intro-heading" class="visually-hidden">Overview</h2>
  <p>
    Our paper <strong>PQ-Vault: Provably Quantum-Safe Asset Custody for Unmodified Ethereum</strong>
    (<a href="https://arxiv.org/abs/2610.29230">arXiv:2610.29230</a>, Hassan Khodaiemehr, Khadijeh Bagheri, Chen Feng, UBC Okanagan)
    shows that once a quantum adversary can break ECDSA, <strong>no add-on layer can protect funds that an ECDSA key still controls</strong>.
    Survivable holdings require that <strong>every check that can release value</strong> use post-quantum verification.
  </p>
  <p>
  <strong>PQ Smart Wallet</strong> instantiates that principle in a concrete product-shaped prototype: an
  <strong>ERC-4337 smart account</strong> whose authorization path accepts <strong>only ML-DSA</strong> (NIST FIPS 204)—not a hybrid hot path that leaves classical keys in charge of upgrades or recovery.
  </p>
  <p class="wallet-status">
    <strong>Status:</strong> Research prototype—<strong>not audited</strong>. Public testnet deployment and security review are the next milestones.
    <a href="/contact/">Contact us</a> for pilot and collaboration discussions.
  </p>
</section>

<section class="wallet-screenshot reveal-target" aria-labelledby="pqsw-screenshot-heading">
  <h2 id="pqsw-screenshot-heading" class="visually-hidden">Prototype screenshot</h2>
  <figure class="wallet-screenshot__figure">
    <img
      class="wallet-screenshot__img"
      src="{{ '/assets/img/pq-smart-wallet-screenshot.png' | relative_url }}"
      width="390"
      height="844"
      alt="PQ Wallet web UI showing ETH balance, Send ETH with ML-DSA signing, key rotation, and guardian recovery with a seven-day veto window. Status badges indicate deployed account and registered ML-DSA key."
      loading="lazy"
    >
    <figcaption class="wallet-screenshot__caption">
      Web wallet prototype on a local chain: ML-DSA UserOperations (~1.3M gas in this transfer), key rotation, and optional PQ guardian with veto window.
    </figcaption>
  </figure>
</section>

<section class="wallet-compare reveal-target" aria-labelledby="pqsw-features-heading">
  <span class="section-eyebrow">Prototype capabilities</span>
  <h2 id="pqsw-features-heading">What we built</h2>
  <div class="wallet-compare__grid">
    <article class="wallet-compare__card wallet-compare__card--accent">
      <h3>PQ-only authorization</h3>
      <ul>
        <li>Smart account validates <strong>ML-DSA</strong> signatures (FIPS 204)</li>
        <li><strong>No ECDSA key</strong> can transfer funds, rotate keys, upgrade the account, or alter recovery</li>
        <li>Key rotation and <strong>guardian recovery</strong> with a veto window</li>
      </ul>
    </article>
    <article class="wallet-compare__card wallet-compare__card--muted">
      <h3>Stack &amp; constraints</h3>
      <ul>
        <li>Command-line and <strong>web wallet</strong> UI</li>
        <li>End-to-end tests on a <strong>local Ethereum</strong> chain with real FIPS 204 signatures</li>
        <li>~<strong>1.3M gas</strong> per transfer—tuned for long-horizon, high-value holdings, not micropayments</li>
        <li><strong>No hard fork</strong>, no new precompile, no mandatory sidechain for the wallet layer</li>
      </ul>
    </article>
  </div>
</section>

<section class="wallet-flow reveal-target" aria-labelledby="pqsw-paper-heading">
  <span class="section-eyebrow">Research lineage</span>
  <h2 id="pqsw-paper-heading">Paper, press, and code</h2>
  <ul class="wallet-flow__steps">
    <li class="wallet-flow__step">
      <span class="wallet-flow__num" aria-hidden="true">1</span>
      <div>
        <h3>PQ-Vault (full architecture)</h3>
        <p>Vault contracts, PQ proof-of-stake sidechain with compact certificates, and optimistic dispute—see our <a href="/news/2026-10-pq-vault-ethereum-custody/">research analysis</a> and <a href="https://github.com/hassankhodaiemehr/PQ-Vault">PQ-Vault repository</a>.</p>
      </div>
    </li>
    <li class="wallet-flow__step">
      <span class="wallet-flow__num" aria-hidden="true">2</span>
      <div>
        <h3>Media coverage</h3>
        <p><a href="https://quantumzeitgeist.com/ethereum-validator-certificate-size-reduction-proof/" target="_blank" rel="noopener noreferrer">Quantum Zeitgeist</a> on certificate scaling and quantum-safe custody on unmodified Ethereum (December 2026).</p>
      </div>
    </li>
    <li class="wallet-flow__step">
      <span class="wallet-flow__num" aria-hidden="true">3</span>
      <div>
        <h3>PQ Smart Wallet (this prototype)</h3>
        <p>Account-abstraction path for treasuries and operators who need a <strong>PQ-only</strong> signing surface today while broader vault/sidechain rollout proceeds.</p>
      </div>
    </li>
  </ul>
</section>

<section class="wallet-ecosystem reveal-target" aria-labelledby="pqsw-collab-heading">
  <span class="section-eyebrow">Collaborate</span>
  <h2 id="pqsw-collab-heading">Help us productize</h2>
  <p>We are seeking partners to move from prototype to pilot and production:</p>
  <ul>
    <li><strong>Treasuries, funds, and custodians</strong> — quantum-readiness pilots for long-hold assets</li>
    <li><strong>ERC-4337 bundler and account-abstraction</strong> infrastructure teams</li>
    <li><strong>Smart-contract auditors</strong> and security engineers</li>
    <li><strong>Investors and strategic partners</strong> in post-quantum digital-asset security</li>
  </ul>
  <div class="wallet-ecosystem__links">
    <a href="/contact/" class="hero-button">Request a pilot conversation</a>
    <a href="/news/2026-12-06-pq-smart-wallet-prototype-quantum-zeitgeist/" class="hero-secondary">Announcement</a>
    <a href="/qtl-wallet/" class="hero-secondary">QTL Wallet (SIM-centric)</a>
  </div>
</section>

</div>