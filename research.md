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

  <div class="metrics-panel">
    <div class="metric-box">
      <div class="metric-value">7</div>
      <div class="metric-label">Publications</div>
    </div>
    <div class="metric-box">
      <div class="metric-value">2</div>
      <div class="metric-label">Surveys</div>
    </div>
    <div class="metric-box">
      <div class="metric-value">5</div>
      <div class="metric-label">PQC / Signatures</div>
    </div>
    <div class="metric-box">
      <div class="metric-value">4</div>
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

    <div class="pub-item" data-tags="pqc">
      <div class="pub-title">Succinct Post-Quantum Zero-Knowledge Proofs of Floating-Point Language-Model Inference</div>
      <div class="pub-authors"><strong>Hassan Khodaiemehr, Khadijeh Bagheri, Chen Feng</strong></div>
      <div class="pub-venue">arXiv preprint, 2026. <a href="https://arxiv.org/abs/2612.06368" target="_blank" rel="noopener noreferrer">arXiv:2612.06368</a> · <a href="https://github.com/hassankhodaiemehr/SuccinctPQ" target="_blank" rel="noopener noreferrer">SuccinctPQ</a> · <a href="https://arxiv.org/abs/2611.29188" target="_blank" rel="noopener noreferrer">prior preprint</a> · <a href="{{ '/news/2026-12-05-pq-vault-it-signatures-market-pq-response/' | relative_url }}">QTL perspective</a></div>
      <div class="pub-tags">
        <span class="pub-tag">PQC</span>
        <span class="pub-tag">Zero-knowledge</span>
      </div>

      <button type="button" class="bibtex-toggle" aria-expanded="false">Show BibTeX ▼</button>
      <div class="bibtex-box">
@misc{khodaiemehr2026succinctpqfplm,
  title={Succinct Post-Quantum Zero-Knowledge Proofs of Floating-Point Language-Model Inference},
  author={Hassan Khodaiemehr and Khadijeh Bagheri and Chen Feng},
  year={2026},
  eprint={2612.06368},
  archivePrefix={arXiv},
  primaryClass={cs.CR},
  url={https://arxiv.org/abs/2612.06368},
  note={Project repository: https://github.com/hassankhodaiemehr/SuccinctPQ},
}
      </div>
    </div>

    <div class="pub-item" data-tags="pqc">
      <div class="pub-title">Ziv Meets Sumcheck: Zero-Knowledge Proofs of Floating-Point LLM Inference</div>
      <div class="pub-authors"><strong>Hassan Khodaiemehr, Khadijeh Bagheri, Chen Feng</strong></div>
      <div class="pub-venue">arXiv preprint, 2026. <a href="https://arxiv.org/abs/2611.29188" target="_blank" rel="noopener noreferrer">arXiv:2611.29188</a> · <a href="https://github.com/hassankhodaiemehr/SuccinctPQ" target="_blank" rel="noopener noreferrer">SuccinctPQ</a> · <a href="{{ '/news/2026-12-05-pq-vault-it-signatures-market-pq-response/' | relative_url }}">QTL perspective</a></div>
      <div class="pub-tags">
        <span class="pub-tag">PQC</span>
        <span class="pub-tag">Zero-knowledge</span>
      </div>

      <button type="button" class="bibtex-toggle" aria-expanded="false">Show BibTeX ▼</button>
      <div class="bibtex-box">
@misc{khodaiemehr2026zivsumcheck,
  title={Ziv Meets Sumcheck: Zero-Knowledge Proofs of Floating-Point LLM Inference},
  author={Hassan Khodaiemehr and Khadijeh Bagheri and Chen Feng},
  year={2026},
  eprint={2611.29188},
  archivePrefix={arXiv},
  primaryClass={cs.LG},
  url={https://arxiv.org/abs/2611.29188},
  note={Project repository: https://github.com/hassankhodaiemehr/SuccinctPQ},
}
      </div>
    </div>

    <div class="pub-item" data-tags="pqc signatures blockchain">
      <div class="pub-title">SILMARILS-MV: Information-Theoretically Secure Multi-Verifier Signatures with Dealer-Free Key Issuance and Linear Aggregation for Permissioned Blockchains</div>
      <div class="pub-authors"><strong>Khadijeh Bagheri, Hassan Khodaiemehr, Chen Feng</strong></div>
      <div class="pub-venue">arXiv preprint, 2026. <a href="https://arxiv.org/abs/2610.31814" target="_blank" rel="noopener noreferrer">arXiv:2610.31814</a> · <a href="{{ '/news/2026-10-silmarils-mv-multiverifier-signatures/' | relative_url }}">QTL analysis</a> · <a href="https://quantumzeitgeist.com/blockchains-signature-forgery-probability-bound-qq1q/" target="_blank" rel="noopener noreferrer">Quantum Zeitgeist</a> · <a href="{{ '/demo/' | relative_url }}">SILMARILS demo</a></div>
      <div class="pub-tags">
        <span class="pub-tag">PQC</span>
        <span class="pub-tag">Signatures</span>
        <span class="pub-tag">Blockchain</span>
      </div>

      <button type="button" class="bibtex-toggle" aria-expanded="false">Show BibTeX ▼</button>
      <div class="bibtex-box">
@misc{bagheri2026silmarilsmv,
  title={SILMARILS-MV: Information-Theoretically Secure Multi-Verifier Signatures with Dealer-Free Key Issuance and Linear Aggregation for Permissioned Blockchains},
  author={Khadijeh Bagheri and Hassan Khodaiemehr and Chen Feng},
  year={2026},
  eprint={2610.31814},
  archivePrefix={arXiv},
  primaryClass={cs.CR},
  url={https://arxiv.org/abs/2610.31814},
}
      </div>
    </div>

    <div class="pub-item" data-tags="blockchain pqc">
      <div class="pub-title">PQ-Vault: Provably Quantum-Safe Asset Custody for Unmodified Ethereum</div>
      <div class="pub-authors"><strong>Hassan Khodaiemehr, Khadijeh Bagheri, Chen Feng</strong></div>
      <div class="pub-venue">arXiv preprint, 2026. <a href="https://arxiv.org/abs/2610.29230" target="_blank" rel="noopener noreferrer">arXiv:2610.29230</a> · <a href="{{ '/news/2026-10-pq-vault-ethereum-custody/' | relative_url }}">QTL analysis</a> · <a href="{{ '/pq-smart-wallet/' | relative_url }}">PQ Smart Wallet</a> · <a href="https://quantumzeitgeist.com/ethereum-validator-certificate-size-reduction-proof/" target="_blank" rel="noopener noreferrer">Quantum Zeitgeist</a></div>
      <div class="pub-tags">
        <span class="pub-tag">Blockchain</span>
        <span class="pub-tag">PQC</span>
      </div>

      <button type="button" class="bibtex-toggle" aria-expanded="false">Show BibTeX ▼</button>
      <div class="bibtex-box">
@misc{khodaiemehr2026pqvault,
  title={PQ-Vault: Provably Quantum-Safe Asset Custody for Unmodified Ethereum},
  author={Hassan Khodaiemehr and Khadijeh Bagheri and Chen Feng},
  year={2026},
  eprint={2610.29230},
  archivePrefix={arXiv},
  primaryClass={cs.CR},
  url={https://arxiv.org/abs/2610.29230},
}
      </div>
    </div>

    <div class="pub-item" data-tags="pqc signatures">
      <div class="pub-title">SILMARILS: Information-Theoretic and Quantum-Secure Designated-Verifier Signatures</div>
      <div class="pub-authors"><strong>Hassan Khodaiemehr, Khadijeh Bagheri, Chen Feng</strong>, Dariia Porechna</div>
      <div class="pub-venue">arXiv preprint, 2026. <a href="https://arxiv.org/abs/2605.03230" target="_blank" rel="noopener noreferrer">arXiv:2605.03230</a> · <a href="{{ '/demo/' | relative_url }}">Interactive demo</a></div>
      <div class="pub-tags">
        <span class="pub-tag">PQC</span>
        <span class="pub-tag">Signatures</span>
      </div>

      <button type="button" class="bibtex-toggle" aria-expanded="false">Show BibTeX ▼</button>
      <div class="bibtex-box">
@misc{khodaiemehr2026silmarilsinformationtheoreticquantumsecuredesignatedverifier,
  title={SILMARILS: Information-Theoretic and Quantum-Secure Designated-Verifier Signatures},
  author={Hassan Khodaiemehr and Khadijeh Bagheri and Chen Feng and Dariia Porechna},
  year={2026},
  eprint={2605.03230},
  archivePrefix={arXiv},
  primaryClass={cs.CR},
  url={https://arxiv.org/abs/2605.03230},
}
      </div>
    </div>

    <div class="pub-item" data-tags="blockchain pqc">
      <div class="pub-title">NIROPoK-Based Post-Quantum Sidechain Design on Ethereum</div>
      <div class="pub-authors"><strong>Hassan Khodaiemehr, Khadijeh Bagheri</strong>, Saeid Yazdinejad, <strong>Chen Feng</strong></div>
      <div class="pub-venue">Cryptology ePrint Archive, 2026. <a href="https://eprint.iacr.org/2026/401" target="_blank" rel="noopener noreferrer">ePrint</a></div>
      <div class="pub-tags">
        <span class="pub-tag">Blockchain</span>
        <span class="pub-tag">PQC</span>
      </div>

      <button type="button" class="bibtex-toggle" aria-expanded="false">Show BibTeX ▼</button>
      <div class="bibtex-box">
@misc{cryptoeprint:2026/401,
  author = {Hassan Khodaiemehr and Khadijeh Bagheri and Saeid Yazdinejad and Chen Feng},
  title = {% raw %}{{NIROPoK}{% endraw %}-Based Post-Quantum Sidechain Design on Ethereum},
  howpublished = {Cryptology {ePrint} Archive, Paper 2026/401},
  year = {2026},
  url = {https://eprint.iacr.org/2026/401}
}
      </div>
    </div>

    <div class="pub-item" data-tags="surveys blockchain">
      <div class="pub-title">Blockchain Security Risk Assessment in Quantum Era, Migration Strategies, and Proactive Defense</div>
      <div class="pub-authors">Yaser Baseri, Abdelhakim Hafid, Yahya Shahsavari, Dimitrios Makrakis, <strong>Hassan Khodaiemehr</strong></div>
      <div class="pub-venue">IEEE Communications Surveys &amp; Tutorials, 2026. <a href="https://doi.org/10.1109/COMST.2025.3621113" target="_blank" rel="noopener noreferrer">DOI</a></div>
      <div class="pub-tags">
        <span class="pub-tag">Surveys</span>
        <span class="pub-tag">Blockchain</span>
      </div>

      <button type="button" class="bibtex-toggle" aria-expanded="false">Show BibTeX ▼</button>
      <div class="bibtex-box">
@ARTICLE{11202410,
  author={Baseri, Yaser and Hafid, Abdelhakim and Shahsavari, Yahya and Makrakis, Dimitrios and Khodaiemehr, Hassan},
  journal={IEEE Communications Surveys & Tutorials},
  title={Blockchain Security Risk Assessment in Quantum Era, Migration Strategies, and Proactive Defense},
  year={2026},
  volume={28},
  pages={2925-2964},
  doi={10.1109/COMST.2025.3621113}
}
      </div>
    </div>

    <div class="pub-item" data-tags="surveys blockchain">
      <div class="pub-title">Navigating the Quantum Computing Threat Landscape for Blockchains: A Comprehensive Survey</div>
      <div class="pub-authors"><strong>Hassan Khodaiemehr, Khadijeh Bagheri, Chen Feng</strong></div>
      <div class="pub-venue">Computer Science Review, 2026. <a href="https://www.sciencedirect.com/science/article/pii/S1574013725001224" target="_blank" rel="noopener noreferrer">ScienceDirect</a></div>
      <div class="pub-tags">
        <span class="pub-tag">Surveys</span>
        <span class="pub-tag">Blockchain</span>
      </div>

      <button type="button" class="bibtex-toggle" aria-expanded="false">Show BibTeX ▼</button>
      <div class="bibtex-box">
@article{KHODAIEMEHR2026100846,
  title = {Navigating the quantum computing threat landscape for blockchains: A comprehensive survey},
  journal = {Computer Science Review},
  volume = {59},
  pages = {100846},
  year = {2026},
  author = {Hassan Khodaiemehr and Khadijeh Bagheri and Chen Feng},
  doi = {10.1016/j.cosrev.2025.100846}
}
      </div>
    </div>

  </div>

  <div class="research-cta">
    <a href="/contact/" class="hero-button">Discuss a Research Collaboration</a>
  </div>

</section>

</div>
