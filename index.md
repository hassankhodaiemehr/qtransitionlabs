---
layout: default
title: Home
description: Post-quantum cryptography, secure architecture, and quantum-resilient systems for critical infrastructure and enterprise.
full_width: true
stylesheet: /assets/css/home.css
script: /assets/js/home.js
---

<div class="hero hero--ibm">
  <div class="hero-bg-layer" aria-hidden="true">
    <video
      class="hero-film site-film"
      autoplay
      muted
      loop
      playsinline
      disablepictureinpicture
      controlslist="nodownload nofullscreen noremoteplayback"
      preload="auto"
      poster="{{ '/assets/img/homepage-hero-poster.jpg' | relative_url }}"
    >
      <source src="{{ '/assets/video/homepage-hero.mp4' | relative_url }}" type="video/mp4">
    </video>
    <div class="hero-film-shade"></div>
    <div class="hero-quantum-field">
      <div class="hero-lattice"></div>
      <div class="hero-aurora"></div>
    </div>
    <svg class="hero-qmesh" viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
      <g class="hero-qmesh-links" stroke="rgba(56, 189, 248, 0.12)" stroke-width="1">
        <line x1="120" y1="180" x2="280" y2="120"/><line x1="280" y1="120" x2="420" y2="200"/>
        <line x1="420" y1="200" x2="560" y2="140"/><line x1="560" y1="140" x2="680" y2="220"/>
        <line x1="200" y1="320" x2="360" y2="280"/><line x1="360" y1="280" x2="500" y2="340"/>
        <line x1="500" y1="340" x2="640" y2="300"/><line x1="280" y1="120" x2="360" y2="280"/>
        <line x1="420" y1="200" x2="500" y2="340"/><line x1="120" y1="180" x2="200" y2="320"/>
      </g>
      <g class="hero-qmesh-nodes" fill="rgba(15, 98, 254, 0.62)">
        <circle cx="120" cy="180" r="3"/><circle cx="280" cy="120" r="4"/><circle cx="420" cy="200" r="3.5"/>
        <circle cx="560" cy="140" r="3"/><circle cx="680" cy="220" r="4"/><circle cx="200" cy="320" r="3"/>
        <circle cx="360" cy="280" r="5"/><circle cx="500" cy="340" r="3.5"/><circle cx="640" cy="300" r="3"/>
      </g>
    </svg>
    <svg class="hero-qwaves" viewBox="0 0 1200 160" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
      <path class="hero-qwave hero-qwave--1" d="M0,80 C150,40 300,120 450,80 S750,40 900,80 S1050,120 1200,80" fill="none" stroke="rgba(15,98,254,0.2)" stroke-width="1.5"/>
      <path class="hero-qwave hero-qwave--2" d="M0,100 C150,140 300,60 450,100 S750,140 900,100 S1050,60 1200,100" fill="none" stroke="rgba(120,169,255,0.15)" stroke-width="1.5"/>
    </svg>
  </div>

  <div class="hero-orbit-layer">
    <div class="hero-atom-stack">
    <div class="atom-system" aria-hidden="true">
      <div class="quantum-pulse">
        <span class="quantum-pulse__ring"></span>
        <span class="quantum-pulse__ring"></span>
        <span class="quantum-pulse__ring"></span>
      </div>
      <div class="quantum-scan"></div>
      <svg class="quantum-entangle" viewBox="0 0 320 320" aria-hidden="true">
        <g class="quantum-entangle__links" fill="none" stroke="rgba(120, 169, 255, 0.4)" stroke-width="1">
          <line x1="160" y1="160" x2="160" y2="28"/><line x1="160" y1="160" x2="274" y2="92"/>
          <line x1="160" y1="160" x2="292" y2="200"/><line x1="160" y1="160" x2="88" y2="272"/>
          <line x1="160" y1="160" x2="46" y2="128"/><line x1="160" y1="160" x2="118" y2="48"/>
        </g>
      </svg>
      <div class="orbit-ring orbit-ring--3">
        <div class="orbit">
          <span class="orbit-comet"></span>
          <div class="orbit-node"></div>
          <div class="orbit-node"></div>
          <div class="orbit-node"></div>
        </div>
      </div>
      <div class="orbit-ring orbit-ring--2">
        <div class="orbit">
          <span class="orbit-comet"></span>
          <div class="orbit-node"></div>
          <div class="orbit-node"></div>
          <div class="orbit-node"></div>
        </div>
      </div>
      <div class="orbit-ring orbit-ring--1 is-quantum-active">
        <div class="orbit">
          <span class="orbit-comet"></span>
          <div class="orbit-node"></div>
          <div class="orbit-node"></div>
          <div class="orbit-node"></div>
        </div>
      </div>
      <div class="qubit-core qubit-core--si-chem" aria-hidden="true">
        <svg class="qubit-core__chem" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Silicon nucleus (schematic)">
          <circle cx="24" cy="24" r="18" fill="rgba(15,23,42,0.25)" stroke="rgba(148,163,184,0.35)" stroke-width="0.6"/>
          <circle cx="24" cy="23" r="4.2" fill="#ef4444"/>
          <circle cx="28.5" cy="21.5" r="3.5" fill="#3b82f6"/>
          <circle cx="19.5" cy="25" r="3.3" fill="#ef4444"/>
          <circle cx="26" cy="27.5" r="3.2" fill="#3b82f6"/>
          <circle cx="21" cy="20" r="2.8" fill="#ef4444"/>
          <circle cx="29" cy="25.5" r="2.6" fill="#3b82f6"/>
          <circle cx="22.5" cy="27" r="2.4" fill="#ef4444"/>
          <circle cx="26.5" cy="19.5" r="2.3" fill="#3b82f6"/>
          <circle cx="20" cy="23.5" r="2.2" fill="#ef4444"/>
          <circle cx="27.5" cy="23" r="2.1" fill="#3b82f6"/>
        </svg>
      </div>
    </div>
    </div>

    <div class="particle particle--sm" style="top:18%; left:16%;"></div>
    <div class="particle" style="top:72%; left:78%;"></div>
    <div class="particle particle--lg" style="top:40%; left:60%;"></div>
    <div class="particle particle--sm" style="top:82%; left:28%;"></div>
    <div class="particle" style="top:28%; left:82%;"></div>
    <div class="particle particle--sm" style="top:55%; left:12%;"></div>
    <div class="particle particle--lg" style="top:12%; left:68%;"></div>
  </div>

  <div class="hero-inner">
    <div class="hero-content">
      <span class="hero-eyebrow">Post‑quantum security</span>
      <h1>Quantum Transition Labs</h1>
      <p class="hero-tagline">Post‑quantum cryptography, secure architecture, and quantum‑resilient systems for critical infrastructure, governments, and high‑value digital platforms.</p>

      <div class="hero-cta-row">
        <a href="/contact/" class="hero-button">Schedule a consultation</a>
        <a href="/pqc-readiness/" class="hero-secondary">Check PQC readiness</a>
      </div>
    </div>

    <div class="hero-metrics-band">
    <div class="hero-stats">
      <div class="hero-stat">
        <strong>10+ years</strong>
        PQC, coding theory &amp; blockchain security
      </div>
      <div class="hero-stat">
        <strong>IEEE / IACR</strong>
        Peer‑reviewed cryptography research
      </div>
      <div class="hero-stat">
        <strong>Global</strong>
        Remote &amp; on‑site engagements
      </div>
    </div>

    <aside class="hero-orbital-readout" id="hero-orbital-readout" aria-labelledby="hero-orbital-readout-heading">
      <div class="hero-orbital-readout__toolbar">
        <h2 class="hero-orbital-readout__heading" id="hero-orbital-readout-heading">Si · Z=14</h2>
        <div class="hero-orbital-readout__actions">
          <div class="hero-orbital-readout__tabs" role="tablist" aria-label="Quantum readout views">
            <button type="button" class="hero-orbital-readout__tab is-active" role="tab" id="hero-orbit-tab-readout" aria-selected="true" aria-controls="hero-orbit-panel-readout" data-orbit-tab="readout">Readout</button>
            <button type="button" class="hero-orbital-readout__tab" role="tab" id="hero-orbit-tab-help" aria-selected="false" aria-controls="hero-orbit-panel-help" data-orbit-tab="help">Help</button>
          </div>
          <button type="button" class="hero-orbital-readout__collapse" data-orbit-collapse aria-expanded="true" aria-controls="hero-orbital-readout-body" aria-label="Shrink readout to top bar" title="Shrink to top">
            <span class="hero-orbital-readout__collapse-icon" aria-hidden="true">▴</span>
          </button>
        </div>
      </div>

      <div class="hero-orbital-readout__body" id="hero-orbital-readout-body">
        <div class="hero-orbital-readout__panel is-active" id="hero-orbit-panel-readout" role="tabpanel" aria-labelledby="hero-orbit-tab-readout" data-orbit-panel="readout">
          <table class="hero-orbital-readout__table">
            <thead>
              <tr>
                <th scope="col">Principal</th>
                <th scope="col">Angular</th>
                <th scope="col">Energy</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td data-col-label="Principal &amp; shell">
                  <dl class="hero-orbital-readout__kv">
                    <div><dt>Z</dt><dd>14 <span class="hero-orbital-readout__hint">(Si)</span></dd></div>
                    <div><dt>n</dt><dd><span data-orbit="n">1</span></dd></div>
                    <div><dt>Shell</dt><dd><span data-orbit="shell">K</span> <span class="hero-orbital-readout__hint">(n=<span data-orbit="n-inline">1</span>)</span></dd></div>
                    <div><dt>⟨r⟩</dt><dd><span data-orbit="r-expect">0.53</span> a₀</dd></div>
                  </dl>
                </td>
                <td data-col-label="Angular &amp; spin">
                  <dl class="hero-orbital-readout__kv">
                    <div><dt>ℓ</dt><dd><span data-orbit="l">0</span> <span class="hero-orbital-readout__tag" data-orbit="l-name">s</span></dd></div>
                    <div><dt>m<sub>ℓ</sub></dt><dd data-orbit="ml">0</dd></div>
                    <div><dt>m<sub>s</sub></dt><dd data-orbit="ms">+½</dd></div>
                    <div><dt>φ</dt><dd><span data-orbit="phi">0</span>°</dd></div>
                  </dl>
                </td>
                <td data-col-label="Energy &amp; |ψ|²">
                  <dl class="hero-orbital-readout__kv">
                    <div><dt>E<sub>bind</sub></dt><dd><span data-orbit="energy">−1782</span> eV</dd></div>
                    <div><dt>Δx·Δp / ℏ</dt><dd data-orbit="uncertainty">≥ 0.52</dd></div>
                  </dl>
                  <div class="hero-orbital-readout__meters">
                    <label class="hero-orbital-readout__meter">
                      <span class="hero-orbital-readout__meter-label">|ψ|²</span>
                      <span class="hero-orbital-readout__meter-track" aria-hidden="true">
                        <span class="hero-orbital-readout__meter-fill" data-orbit-fill="psi"></span>
                      </span>
                      <span class="hero-orbital-readout__meter-value" data-orbit="psi">0.74</span>
                    </label>
                    <label class="hero-orbital-readout__meter">
                      <span class="hero-orbital-readout__meter-label">Δr (σ)</span>
                      <span class="hero-orbital-readout__meter-track" aria-hidden="true">
                        <span class="hero-orbital-readout__meter-fill" data-orbit-fill="delta-r"></span>
                      </span>
                      <span class="hero-orbital-readout__meter-value" data-orbit="delta-r">0.41</span>
                    </label>
                  </div>
                </td>
              </tr>
            </tbody>
            <tfoot>
              <tr>
                <td colspan="3">
                  <p class="hero-orbital-readout__sync" aria-live="polite">
                    <span class="hero-orbital-readout__sync-label">Active ring:</span>
                    <strong data-orbit="active-shell">Si · n = 1 1s</strong>
                    · 3 phases · <span class="hero-orbital-readout__time">18&nbsp;sec</span> spectrum cycle
                  </p>
                </td>
              </tr>
            </tfoot>
          </table>
        </div>

        <div class="hero-orbital-readout__panel" id="hero-orbit-panel-help" role="tabpanel" aria-labelledby="hero-orbit-tab-help" data-orbit-panel="help" hidden>
          <div class="hero-orbital-readout__help hero-orbital-readout__help--grid">
            <div class="hero-orbital-readout__help-col">
              <p class="hero-orbital-readout__help-title">Why Silicon (Si)</p>
              <p class="hero-orbital-readout__help-prose">Silicon (<span class="hero-orbital-readout__sym">Z=14</span>) sits at the foundation of modern computing. Fourteen protons define its nuclear charge, while its ground-state electronic configuration, <span class="hero-orbital-readout__sym">[Ne] 3s² 3p²</span>, underpins the semiconductor technologies that power contemporary electronics, silicon photonics, and many quantum-device platforms.</p>
              <p class="hero-orbital-readout__help-prose">At QTL, silicon serves as a visual metaphor: a bridge between the fundamental physics that enabled the digital age and the post-quantum infrastructure that will secure its future. This animation is an educational and design element, not a simulation, DFT model, or experimental cryogenic readout.</p>
              <p class="hero-orbital-readout__help-title">Visual design</p>
              <p class="hero-orbital-readout__help-prose">Three concentric rings highlight the <span class="hero-orbital-readout__sym">K</span>, <span class="hero-orbital-readout__sym">L</span>, and <span class="hero-orbital-readout__sym">M</span> shells while a synchronized radar sweep walks successive phases. Real orbitals are 3D probability clouds; the rings only show which shell is emphasized.</p>
            </div>
            <div class="hero-orbital-readout__help-col">
              <p class="hero-orbital-readout__help-title">What you&rsquo;re seeing</p>
              <dl class="hero-orbital-readout__help-defs">
                <div><dt>Nucleus</dt><dd>Protons (red) and neutrons (blue) in a translucent sphere—atomic illustration, not a lattice or qubit dot.</dd></div>
                <div><dt>Electron shells</dt><dd>Three rings; the active ring glows brightest. Motion suggests probability density, not Bohr tracks.</dd></div>
                <div><dt>Radar sweep</dt><dd>Scan and palette share a <span class="hero-orbital-readout__time">18&nbsp;sec</span> cycle with this readout.</dd></div>
              </dl>
              <p class="hero-orbital-readout__help-title">Three phases</p>
              <dl class="hero-orbital-readout__help-defs">
                <div><dt>Phase 1 · K · <span class="hero-orbital-readout__sym">1s</span></dt><dd>Stability and roots of trust, foundational primitives, long-lived integrity.</dd></div>
                <div><dt>Phase 2 · L · <span class="hero-orbital-readout__sym">2p</span></dt><dd>Platform-level security and system-wide trust architectures.</dd></div>
                <div><dt>Phase 3 · M · <span class="hero-orbital-readout__sym">3p</span></dt><dd>Deployment: firmware, HSMs, TLS, and PQC on silicon in the field.</dd></div>
              </dl>
            </div>
            <div class="hero-orbital-readout__help-col">
              <p class="hero-orbital-readout__help-title">Readout columns</p>
              <dl class="hero-orbital-readout__help-defs">
                <div><dt>Principal</dt><dd><span class="hero-orbital-readout__sym">Z</span>, <span class="hero-orbital-readout__sym">n</span>, shell (<span class="hero-orbital-readout__sym">K</span>/<span class="hero-orbital-readout__sym">L</span>/<span class="hero-orbital-readout__sym">M</span>), illustrative ⟨<span class="hero-orbital-readout__sym">r</span>⟩ in <span class="hero-orbital-readout__sym">a₀</span>.</dd></div>
                <div><dt>Angular &amp; spin</dt><dd><span class="hero-orbital-readout__sym">ℓ</span>, <span class="hero-orbital-readout__sym">s</span>/<span class="hero-orbital-readout__sym">p</span>, <span class="hero-orbital-readout__sym">m<sub>ℓ</sub></span>, <span class="hero-orbital-readout__sym">m<sub>s</sub></span>, phase <span class="hero-orbital-readout__sym">φ</span> within the <span class="hero-orbital-readout__time">18&nbsp;sec</span> cycle.</dd></div>
                <div><dt>Energy &amp; <span class="hero-orbital-readout__sym">|ψ|²</span></dt><dd><span class="hero-orbital-readout__sym">E<sub>bind</sub></span>, uncertainty indicator, and bars for density and <span class="hero-orbital-readout__sym">Δr</span>—pedagogical only.</dd></div>
              </dl>
              <p class="hero-orbital-readout__help-title">Timing</p>
              <p class="hero-orbital-readout__help-prose">Durations use <span class="hero-orbital-readout__time">sec</span>, not subshell <span class="hero-orbital-readout__sym">s</span> labels. The footer tracks the active shell.</p>
              <p class="hero-orbital-readout__help-note">Illustration only—not simulation, cryogenic readout, or security benchmark.</p>
            </div>
          </div>
        </div>
      </div>
    </aside>
    </div>
  </div>
</div>

<div class="homepage">

  <section class="home-section home-section--intro" aria-labelledby="home-intro-heading">
    <span class="section-eyebrow reveal-target">Overview</span>
    <div class="section-title reveal-target" id="home-intro-heading">Quantum‑Safe Security for High‑Assurance Systems</div>
    <div class="section-subtitle reveal-target">Research‑driven. Enterprise‑ready. Built for the quantum era.</div>

    <p class="home-lead reveal-target">
      Quantum Transition Labs (QTL) specializes in post‑quantum cryptography (PQC),
      cryptographic modernization, and quantum‑resilient architecture for critical infrastructure,
      government, and high‑value digital platforms.
    </p>

    <section class="home-about-facts reveal-target" aria-labelledby="about-qtl-heading">
      <h2 id="about-qtl-heading" class="home-about-facts__title">At a glance</h2>
      <p class="home-about-facts__lead">
        Research‑led security engineering for the quantum era—we build and deploy quantum‑resilient
        systems, not just advisory decks.
      </p>
      <dl class="home-about-facts__list">
        <div class="home-about-facts__row">
          <dt>Who we are</dt>
          <dd>
            <strong>Quantum Transition Labs (QTL)</strong> — post‑quantum cryptography, secure
            architecture, and cryptographic modernization for critical infrastructure, government,
            financial services, and high‑value digital platforms.
          </dd>
        </div>
        <div class="home-about-facts__row home-about-facts__row--solutions">
          <dt>Dedicated solutions</dt>
          <dd>
            <ul class="home-about-facts__solutions">
              <li><a href="/pqc-readiness/">PQC Readiness</a> — interactive self‑assessment, CBOM methodology, and migration FAQ</li>
              <li><a href="/demo/">SILMARILS TDV</a> — 160‑byte designated‑verifier authentication for permissioned ledgers</li>
              <li><a href="/pq-smart-wallet/">PQ Smart Wallet</a> — ERC‑4337 smart account, ML‑DSA only (PQ‑Vault research prototype)</li>
              <li><a href="/qtl-wallet/">QTL Wallet</a> — SIM‑anchored signing for government ID, banking, healthcare, and regulated sectors</li>
              <li><a href="/services/">PQC migration programs</a> — discovery, roadmap, pilot, and production rollout</li>
              <li>Quantum‑safe protocol engineering — hybrid TLS, PKI/HSM integration, crypto‑agile reference designs</li>
              <li>Blockchain &amp; custody hardening — wallet architecture, on‑chain signature evaluation, Web3 stacks</li>
              <li>AI‑assisted crypto analysis — automated misconfiguration detection and protocol risk scoring</li>
            </ul>
          </dd>
        </div>
        <div class="home-about-facts__row">
          <dt>How we deliver</dt>
          <dd>
            Hands‑on architecture and implementation support—sprint assessments, embedded program
            partnerships, and targeted engineering for PKI, blockchain, cloud KMS, and protocol stacks.
            <a href="/services/">See engagement models</a>.
          </dd>
        </div>
        <div class="home-about-facts__row">
          <dt>Research &amp; contributions</dt>
          <dd>
            Peer‑reviewed cryptography (IEEE, IACR); original work on SILMARILS designated‑verifier
            authentication, SIM‑centric wallet architecture, and crypto‑agile migration patterns.
            <a href="/research/">Publications</a>.
          </dd>
        </div>
        <div class="home-about-facts__row">
          <dt>Sectors</dt>
          <dd>Critical infrastructure, financial services &amp; fintech, government &amp; digital ID, healthcare, cloud/SaaS, blockchain &amp; Web3, research labs</dd>
        </div>
        <div class="home-about-facts__row">
          <dt>Headquarters</dt>
          <dd>Vancouver, BC, Canada — global remote and on‑site delivery</dd>
        </div>
        <div class="home-about-facts__row">
          <dt>Contact</dt>
          <dd><a href="mailto:contact@qtransitionlabs.com">contact@qtransitionlabs.com</a> · <a href="/contact/">Schedule a consultation</a></dd>
        </div>
      </dl>
    </section>

    <section class="home-solutions reveal-target" aria-labelledby="home-solutions-heading">
      <h2 id="home-solutions-heading" class="home-solutions__title">Dedicated solutions</h2>
      <div class="home-solutions__grid">
        <a href="/pqc-readiness/" class="home-solutions__card">
          <span class="home-solutions__label">Platform</span>
          <strong>PQC Readiness</strong>
          <span class="home-solutions__desc">Self‑assessment, CBOM methodology, and migration FAQ</span>
        </a>
        <a href="/demo/" class="home-solutions__card">
          <span class="home-solutions__label">Live demo</span>
          <strong>SILMARILS TDV</strong>
          <span class="home-solutions__desc">160‑byte designated‑verifier auth for permissioned ledgers</span>
        </a>
        <a href="/pq-smart-wallet/" class="home-solutions__card">
          <span class="home-solutions__label">Prototype</span>
          <strong>PQ Smart Wallet</strong>
          <span class="home-solutions__desc">Quantum‑safe ERC‑4337 account—ML‑DSA only, no ECDSA escape path</span>
        </a>
        <a href="/qtl-wallet/" class="home-solutions__card">
          <span class="home-solutions__label">Architecture</span>
          <strong>QTL Wallet</strong>
          <span class="home-solutions__desc">Government ID, banking, healthcare—SIM‑anchored key splitting</span>
        </a>
      </div>
    </section>

    <div class="home-pillars">
      <div class="home-pillar reveal-target">
        <span class="home-pillar__icon" aria-hidden="true">⚛️</span>
        <h3 class="home-pillar__title">Research‑Led</h3>
        <p class="home-pillar__text">Peer‑reviewed cryptography from IEEE, IACR, and leading security venues.</p>
      </div>
      <div class="home-pillar reveal-target">
        <span class="home-pillar__icon" aria-hidden="true">🏢</span>
        <h3 class="home-pillar__title">Enterprise‑Ready</h3>
        <p class="home-pillar__text">Phased migration programs from discovery and roadmap through pilot and production rollout.</p>
      </div>
      <div class="home-pillar reveal-target">
        <span class="home-pillar__icon" aria-hidden="true">🔒</span>
        <h3 class="home-pillar__title">Crypto‑Agile</h3>
        <p class="home-pillar__text">Architecture designed to adapt as algorithms and threat models evolve.</p>
      </div>
    </div>

    <div class="home-metrics reveal-target">
      <div class="home-metric">
        <span class="home-metric__value" data-count="10" data-suffix="+">10+</span>
        <span class="home-metric__label">Years PQC research</span>
      </div>
      <div class="home-metric">
        <span class="home-metric__value" data-count="4">4</span>
        <span class="home-metric__label">Dedicated solutions built</span>
      </div>
      <div class="home-metric">
        <span class="home-metric__value" data-count="6">6</span>
        <span class="home-metric__label">Core service lines</span>
      </div>
    </div>
  </section>

  <section class="film-scene" id="films" aria-labelledby="film-archive-heading">
    <video
      class="site-film film-scene__video"
      autoplay
      muted
      loop
      playsinline
      disablepictureinpicture
      controlslist="nodownload nofullscreen noremoteplayback"
      preload="metadata"
      poster="{{ '/assets/img/film-archive-poster.jpg' | relative_url }}"
      aria-hidden="true"
    >
      <source src="{{ '/assets/video/film-archive.mp4' | relative_url }}" type="video/mp4">
    </video>
    <div class="film-scene__shade" aria-hidden="true"></div>
    <div class="film-scene__copy reveal-target">
      <p class="film-scene__eyebrow">The threat already in motion</p>
      <h2 id="film-archive-heading">Copied today. Opened later.</h2>
      <p>Encrypted traffic can be archived now and decrypted when a capable quantum computer arrives. Long-lived records are already inside that window.</p>
    </div>
  </section>

  <section class="film-scene film-scene--lattice" aria-labelledby="film-lattice-heading">
    <video
      class="site-film film-scene__video"
      autoplay
      muted
      loop
      playsinline
      disablepictureinpicture
      controlslist="nodownload nofullscreen noremoteplayback"
      preload="metadata"
      poster="{{ '/assets/img/film-lattice-poster.jpg' | relative_url }}"
      aria-hidden="true"
    >
      <source src="{{ '/assets/video/film-lattice.mp4' | relative_url }}" type="video/mp4">
    </video>
    <div class="film-scene__shade" aria-hidden="true"></div>
    <div class="film-scene__copy reveal-target">
      <p class="film-scene__eyebrow">The migration</p>
      <h2 id="film-lattice-heading">From scattered keys to a deliberate design.</h2>
      <p>Post-quantum readiness is a change of structure: inventory what is exposed, then move systems onto cryptography built to last.</p>
    </div>
  </section>

  <section class="home-section home-section--partners" aria-label="Industries we serve">
    <p class="partner-label reveal-target">Who we work with</p>
    <div class="partner-marquee reveal-target">
      <div class="partner-marquee__track">
        <span class="partner-pill">Critical infrastructure</span>
        <span class="partner-pill">Financial &amp; fintech</span>
        <span class="partner-pill">Government &amp; digital ID</span>
        <span class="partner-pill">Healthcare &amp; life sciences</span>
        <span class="partner-pill">Cloud &amp; SaaS</span>
        <span class="partner-pill">Blockchain &amp; Web3</span>
        <span class="partner-pill">Research labs</span>
      </div>
    </div>
  </section>

  <section class="home-section home-section--services" aria-labelledby="home-services-heading">
    <span class="section-eyebrow reveal-target">Capabilities</span>
    <div class="section-title reveal-target" id="home-services-heading">Services</div>
    <p class="section-subtitle reveal-target">End‑to‑end support from discovery through deployment.</p>

    <div class="capabilities-grid">

      <div class="cap-card reveal-target">
        <span class="cap-card__icon" aria-hidden="true">🔐</span>
        <h3>Post‑Quantum Cryptography Migration</h3>
        <ul>
          <li>Cryptographic inventory &amp; dependency mapping</li>
          <li>PQC algorithm selection (ML‑KEM, ML‑DSA, SLH‑DSA)</li>
          <li>Hybrid classical–quantum transition strategies</li>
          <li>Protocol redesign &amp; interoperability validation</li>
        </ul>
        <a href="/services/" class="cap-card__link">Learn more</a>
      </div>

      <div class="cap-card reveal-target">
        <span class="cap-card__icon" aria-hidden="true">🏗️</span>
        <h3>Secure Architecture &amp; Systems Engineering</h3>
        <ul>
          <li>Zero‑trust, privacy‑by‑design architectures</li>
          <li>Secure key management &amp; HSM integration</li>
          <li>Cloud‑native cryptographic modernization</li>
          <li>Threat modeling for quantum‑capable adversaries</li>
        </ul>
        <a href="/services/" class="cap-card__link">Learn more</a>
      </div>

      <div class="cap-card reveal-target">
        <span class="cap-card__icon" aria-hidden="true">⛓️</span>
        <h3>Blockchain &amp; Distributed Systems Security</h3>
        <ul>
          <li>Quantum‑safe consensus mechanisms</li>
          <li>Wallet &amp; key‑lifecycle hardening</li>
          <li>Lattice‑based signature integration</li>
          <li>PQC‑ready smart‑contract frameworks</li>
        </ul>
        <a href="/services/" class="cap-card__link">Learn more</a>
      </div>

      <div class="cap-card reveal-target">
        <span class="cap-card__icon" aria-hidden="true">🤖</span>
        <h3>AI‑Enhanced Security Analysis</h3>
        <ul>
          <li>Automated cryptographic misconfiguration detection</li>
          <li>AI‑assisted protocol verification</li>
          <li>ML‑driven risk scoring for long‑lived systems</li>
        </ul>
        <a href="/services/" class="cap-card__link">Learn more</a>
      </div>

    </div>
  </section>

  <section class="home-section home-section--why" aria-labelledby="home-why-heading">
    <span class="section-eyebrow reveal-target">Urgency</span>
    <div class="section-title reveal-target" id="home-why-heading">Why Quantum Security Now</div>
    <p class="section-subtitle reveal-target">The threat is already here—even if quantum computers aren't.</p>

    <div class="home-why-grid">
      <article class="home-why-card reveal-target">
        <span class="home-why-card__icon" aria-hidden="true">📡</span>
        <h3 class="home-why-card__title">Harvest‑Now‑Decrypt‑Later</h3>
        <p class="home-why-card__text">Adversaries are capturing encrypted data today to decrypt once quantum computers mature. Long‑lived secrets are already at risk.</p>
      </article>
      <article class="home-why-card reveal-target">
        <span class="home-why-card__icon" aria-hidden="true">📋</span>
        <h3 class="home-why-card__title">NIST Standards Finalized</h3>
        <p class="home-why-card__text">ML‑KEM, ML‑DSA, and SLH‑DSA are ready for deployment. Global adoption timelines are accelerating across government and industry.</p>
      </article>
      <article class="home-why-card reveal-target">
        <span class="home-why-card__icon" aria-hidden="true">📚</span>
        <h3 class="home-why-card__title">Decades of Data at Stake</h3>
        <p class="home-why-card__text">Health, financial, and government records must remain confidential for 20+ years—far beyond today's cryptography.</p>
      </article>
      <article class="home-why-card reveal-target">
        <span class="home-why-card__icon" aria-hidden="true">⚖️</span>
        <h3 class="home-why-card__title">Regulatory Mandates</h3>
        <p class="home-why-card__text">Governments worldwide now require PQC migration plans. Early movers reduce cost, risk, and operational disruption.</p>
      </article>
    </div>

    <div class="home-signals reveal-target reveal-active" id="home-policy-signals">
      <span class="home-signals__label">Global policy signals</span>
      <p class="home-signals__hint">Click a region to read details — Ctrl+click opens the official source in a new tab.</p>
      <div class="home-signals__buttons" role="tablist" aria-label="Global policy signals">
        <a
          href="https://www.whitehouse.gov/fact-sheets/2025/06/fact-sheet-president-donald-j-trump-reprioritizes-cybersecurity-efforts-to-protect-america/"
          class="home-signal is-active"
          data-signal="us"
          role="tab"
          aria-selected="true"
          aria-controls="home-signal-panel-us"
          id="home-signal-tab-us"
          target="_blank"
          rel="noopener noreferrer"
        >U.S. PQC mandate</a>
        <a
          href="https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662430/nsa-advises-immediate-transition-to-post-quantum-cryptography-to-protect-nation/"
          class="home-signal"
          data-signal="nsa"
          role="tab"
          aria-selected="false"
          aria-controls="home-signal-panel-nsa"
          id="home-signal-tab-nsa"
          target="_blank"
          rel="noopener noreferrer"
        >NSA NSS advisory</a>
        <a
          href="https://www.ncsc.gov.uk/news/ncsc-advises-urgent-action-on-migration-to-post-quantum-cryptography"
          class="home-signal"
          data-signal="uk"
          role="tab"
          aria-selected="false"
          aria-controls="home-signal-panel-uk"
          id="home-signal-tab-uk"
          target="_blank"
          rel="noopener noreferrer"
        >England &amp; UK</a>
        <a
          href="https://www.cyber.gc.ca/en/guidance/roadmap-migration-post-quantum-cryptography-government-canada-itsm40001"
          class="home-signal"
          data-signal="ca"
          role="tab"
          aria-selected="false"
          aria-controls="home-signal-panel-ca"
          id="home-signal-tab-ca"
          target="_blank"
          rel="noopener noreferrer"
        >Canada roadmap</a>
        <a
          href="https://digital-strategy.ec.europa.eu/en/library/coordinated-implementation-roadmap-transition-post-quantum-cryptography"
          class="home-signal"
          data-signal="eu"
          role="tab"
          aria-selected="false"
          aria-controls="home-signal-panel-eu"
          id="home-signal-tab-eu"
          target="_blank"
          rel="noopener noreferrer"
        >EU transition</a>
        <a
          href="https://www.cyber.gc.ca/en/news-events/g7-cybersecurity-working-group-statement-preparing-post-quantum-cryptography-migration"
          class="home-signal"
          data-signal="g7"
          role="tab"
          aria-selected="false"
          aria-controls="home-signal-panel-g7"
          id="home-signal-tab-g7"
          target="_blank"
          rel="noopener noreferrer"
        >G7 coordination</a>
      </div>
      <div class="home-signals__panel" aria-live="polite">
        <div class="home-signals__panel-inner">
          <article
            class="home-signal-detail is-active"
            id="home-signal-panel-us"
            data-signal="us"
            role="tabpanel"
            aria-labelledby="home-signal-tab-us"
          >
            <h4 class="home-signal-detail__title">U.S. PQC mandate</h4>
            <p class="home-signal-detail__text">
              Executive Order 14412 (June 22, 2026) and <strong>OMB M‑26‑15</strong> (June 24, 2026) establish the first detailed
              federal five‑phase post‑quantum migration schedule running through 2035 — the most explicit U.S. government timeline published to date.
            </p>
            <ul class="home-signal-detail__list">
              <li>Every agency must submit a <strong>PQC Migration Plan</strong> to OMB and the Office of the National Cyber Director by <strong>October 22, 2026</strong>, including automated cryptographic inventory methodology, crypto‑agility architecture, and governance roles.</li>
              <li>Priority targets: post‑quantum <strong>key establishment</strong> for high‑value assets by <strong>December 31, 2030</strong>; <strong>PQC digital signatures</strong> for priority systems by end of <strong>2031</strong>.</li>
              <li>For <strong>National Security Systems</strong>, NSA’s <strong>2 December 2026</strong> advisory (<strong>PP‑26‑4956</strong>) requires immediate inventory, TLS&nbsp;1.3, PQC roots of trust, and <strong>CNSA&nbsp;2.0</strong> in new acquisitions. New commercial NSS must support CNSA&nbsp;2.0 from <strong>2027</strong>; equipment that cannot is phased out by <strong>2030</strong>. General use is <strong>ML‑KEM‑1024</strong> and <strong>ML‑DSA‑87</strong>. Select <strong>NSA NSS advisory</strong> above for the six‑step checklist, or read the <a href="/news/2026-12-02-nsa-immediate-actions-cnsa-2/">QTL briefing</a>.</li>
            </ul>
          </article>
          <article
            class="home-signal-detail"
            id="home-signal-panel-nsa"
            data-signal="nsa"
            role="tabpanel"
            aria-labelledby="home-signal-tab-nsa"
            hidden
          >
            <h4 class="home-signal-detail__title">NSA immediate actions for National Security Systems</h4>
            <p class="home-signal-detail__text">
              On <strong>2 December 2026</strong> NSA published Cybersecurity Advisory <strong>PP‑26‑4956</strong>, <em>Immediate Actions to Push Toward Post‑Quantum</em>.
              It does not change the CNSA 2.0 calendar restated on 1 October 2026. It orders NSS owners, operators, vendors, and the Defense Industrial Base
              to start inventory, TLS, trust‑anchor, and acquisition work now — citing harvest‑now‑decrypt‑later risk and responsible disclosures from frontier AI labs.
              The UK <strong>NCSC</strong> issued a same‑day public response — see <strong>England &amp; UK</strong> above.
              <a href="/news/2026-12-02-nsa-immediate-actions-cnsa-2/">QTL briefing →</a>
            </p>
            <ul class="home-signal-detail__list">
              <li><strong>Six ordered steps:</strong> cryptographic inventory across TLS, IPsec, SSH, PKI, and code signing; move to <strong>TLS 1.3</strong> (PQC where available); stand up <strong>PQC CAs and roots</strong>; reissue certificates and re‑sign firmware; apply vendor updates and disable non‑PQC defaults; triage systems that cannot migrate.</li>
              <li><strong>Procurement:</strong> specify <strong>CNSA 2.0</strong> in new buys, prefer validated products, and treat <strong>firmware signatures and hardware roots of trust</strong> as urgent — they often cannot be changed after purchase.</li>
              <li><strong>Calendar:</strong> new commercial NSS must support CNSA 2.0 from <strong>2027</strong>; non‑upgradable legacy equipment is phased out by <strong>2030</strong>. General use requires <strong>ML‑KEM‑1024</strong> and <strong>ML‑DSA‑87</strong>, not the smaller NIST FIPS parameter sets.</li>
            </ul>
          </article>
          <article
            class="home-signal-detail"
            id="home-signal-panel-uk"
            data-signal="uk"
            role="tabpanel"
            aria-labelledby="home-signal-tab-uk"
            hidden
          >
            <h4 class="home-signal-detail__title">UK NCSC — urgent PQC migration (England &amp; UK)</h4>
            <p class="home-signal-detail__text">
              On <strong>2 December 2026</strong> the UK <strong>National Cyber Security Centre</strong> (NCSC, part of GCHQ) urged organisations to accelerate post‑quantum migration
              in line with existing NCSC timelines, responding directly to the NSA advisory on risks to cryptographic systems in use today.
              NCSC did not publish new “by” dates; it reinforced that migration is essential and that leaders should act now rather than defer mobilisation.
            </p>
            <ul class="home-signal-detail__list">
              <li><strong>NCSC timelines (unchanged):</strong> organisations with high‑value data, critical systems, or complex dependencies should complete the <strong>highest‑priority PQC actions by 1 January 2031</strong>, with discovery and planning work on existing NCSC guidance (including understanding the digital estate ahead of wider rollout).</li>
              <li><strong>Do now:</strong> adopt NCSC‑recommended <strong>PQC profiles for TLS</strong>, map supplier and cloud dependencies, and confirm <strong>cloud providers’ PQC roadmaps</strong>; improve overall cyber resilience while migrating in a measured way.</li>
              <li><strong>Government:</strong> the <strong>Government Cyber Action Plan</strong> commits to a government‑wide PQC road map by <strong>April 2027</strong>. Ministers told Parliament on <strong>3 December 2026</strong> there is no assessed immediate widespread break, but that essential services and suppliers should migrate on NCSC timescales — aligned with allied coordination (including the <strong>Bank of England / U.S. Treasury</strong> financial‑sector work).</li>
            </ul>
          </article>
          <article
            class="home-signal-detail"
            id="home-signal-panel-ca"
            data-signal="ca"
            role="tabpanel"
            aria-labelledby="home-signal-tab-ca"
            hidden
          >
            <h4 class="home-signal-detail__title">Canada roadmap</h4>
            <p class="home-signal-detail__text">
              The Government of Canada’s <strong>ITS M40001</strong> roadmap sets a phased path for migrating federal departments, agencies,
              and Crown corporations to post‑quantum cryptography — aligned with NIST standards and allied coordination efforts.
            </p>
            <ul class="home-signal-detail__list">
              <li>Emphasizes <strong>cryptographic discovery</strong>, dependency mapping, and risk‑based prioritization before large‑scale replacement.</li>
              <li>Coordinates migration across government systems that depend on RSA, ECC, and legacy PKI — including identity, communications, and data‑at‑rest protections.</li>
              <li>Positions Canada alongside U.S., EU, and G7 timelines so vendors and cross‑border operators can plan interoperable PQC rollouts.</li>
            </ul>
          </article>
          <article
            class="home-signal-detail"
            id="home-signal-panel-eu"
            data-signal="eu"
            role="tabpanel"
            aria-labelledby="home-signal-tab-eu"
            hidden
          >
            <h4 class="home-signal-detail__title">EU transition</h4>
            <p class="home-signal-detail__text">
              The European Commission’s <strong>Coordinated Implementation Roadmap</strong> aligns EU member states on how and when to
              transition public‑key cryptography to NIST‑standardized post‑quantum algorithms.
            </p>
            <ul class="home-signal-detail__list">
              <li>Harmonizes national timelines so digital infrastructure, regulated sectors, and cross‑border services move in step rather than fragmenting on incompatible algorithms.</li>
              <li>Promotes <strong>crypto‑agility</strong> — the ability to swap algorithms as standards and threat models evolve — as a core architectural requirement.</li>
              <li>Supports sector‑specific guidance for governments, cloud providers, and critical infrastructure operators implementing ML‑KEM and ML‑DSA in production systems.</li>
            </ul>
          </article>
          <article
            class="home-signal-detail"
            id="home-signal-panel-g7"
            data-signal="g7"
            role="tabpanel"
            aria-labelledby="home-signal-tab-g7"
            hidden
          >
            <h4 class="home-signal-detail__title">G7 coordination</h4>
            <p class="home-signal-detail__text">
              The <strong>G7 Cybersecurity Working Group</strong> issued a joint statement urging allied economies to prepare coordinated
              post‑quantum cryptography migration programs — treating PQC as a shared resilience priority, not isolated national policy.
            </p>
            <ul class="home-signal-detail__list">
              <li>Calls for aligned timelines, interoperable standards, and orderly <strong>hybrid transition</strong> rather than disruptive overnight replacement.</li>
              <li>Includes sector‑specific coordination — notably the <strong>G7 Cyber Expert Group roadmap</strong> for financial services, developed with the U.S. Treasury and Bank of England.</li>
              <li>Signals to multinational vendors and regulated industries that PQC readiness will increasingly shape procurement, audits, and third‑party risk assessments across G7 markets.</li>
            </ul>
          </article>
        </div>
      </div>
    </div>
  </section>

  <section class="home-section home-section--news" aria-labelledby="home-news-heading">
    <span class="section-eyebrow reveal-target">Insights</span>
    <div class="section-title reveal-target" id="home-news-heading">Latest Signals</div>
    <p class="section-subtitle reveal-target">Policy, standards, and industry developments shaping the quantum transition.</p>

    {% assign signal_items = site.news | sort: 'date' | reverse %}
    <div class="home-briefing">
      <div class="home-briefing__bar reveal-target">
        <p class="home-briefing__note"><span class="home-briefing__pulse" aria-hidden="true"></span>Signal desk · six newest transmissions</p>
        <span class="home-briefing__count">{{ site.news | size }} briefings held in the archive</span>
      </div>

      <div class="home-briefing__board">
        {% for item in signal_items limit: 6 %}
        {% if forloop.first %}
        <article class="home-briefing-lead reveal-target" data-category="{{ item.category | downcase | default: 'update' }}">
          <span class="home-briefing-lead__stamp" aria-hidden="true">
            <span class="home-briefing-lead__stamp-day">{{ item.date | date: '%d' | remove_first: '0' }}</span>
            <span class="home-briefing-lead__stamp-mon">{{ item.date | date: '%b' }}</span>
          </span>
          <div class="home-briefing-lead__meta">
            <span class="home-briefing-kicker">Transmission 01</span>
            {% if item.category %}
            <span class="home-briefing-cat" data-category="{{ item.category | downcase }}">{{ item.category }}</span>
            {% endif %}
            {% if item.source_name %}
            <span class="home-briefing-source">{{ item.source_name }}</span>
            {% endif %}
            <time datetime="{{ item.date | date: '%Y-%m-%d' }}">{{ item.date | date: '%b %d, %Y' }}</time>
          </div>
          <h3 class="home-briefing-lead__title"><a href="{{ item.url | relative_url }}">{{ item.title }}</a></h3>
          <p class="home-briefing-lead__excerpt">{{ item.excerpt | strip_html | truncate: 240 }}</p>
          <svg class="home-briefing-wave" viewBox="0 0 320 36" aria-hidden="true" focusable="false">
            <path d="M0 20 C 18 20, 22 8, 40 8 S 58 28, 78 28 S 96 12, 116 12 S 136 26, 156 26 S 176 6, 198 6 S 216 24, 236 24 S 256 14, 276 14 S 296 22, 320 18"/>
          </svg>
          <a href="{{ item.url | relative_url }}" class="home-briefing-lead__cta">Open the briefing</a>
        </article>
        {% else %}
        <article class="home-briefing-tile reveal-target" data-category="{{ item.category | downcase | default: 'update' }}">
          <a class="home-briefing-tile__link" href="{{ item.url | relative_url }}">
            <span class="home-briefing-tile__top">
              <span class="home-briefing-tile__index">0{{ forloop.index }}</span>
              {% if item.category %}
              <span class="home-briefing-cat" data-category="{{ item.category | downcase }}">{{ item.category }}</span>
              {% endif %}
              <time datetime="{{ item.date | date: '%Y-%m-%d' }}">{{ item.date | date: '%b %d' }}</time>
            </span>
            <span class="home-briefing-tile__title">{{ item.title }}</span>
            <span class="home-briefing-tile__excerpt">{{ item.excerpt | strip_html | truncate: 110 }}</span>
            {% if item.source_name %}
            <span class="home-briefing-tile__source">{{ item.source_name }}</span>
            {% endif %}
          </a>
        </article>
        {% endif %}
        {% endfor %}
      </div>
    </div>

    <p class="home-news-more reveal-target">
      <a href="/news/" class="hero-secondary">View all news &amp; insights</a>
    </p>
  </section>

  <section class="home-cta-band reveal-target" aria-labelledby="home-cta-heading">
    <div class="home-cta-band__glow" aria-hidden="true"></div>
    <h2 id="home-cta-heading" class="home-cta-band__title">Work With Us</h2>
    <p class="home-cta-band__text">
      Move from <em>"we should think about PQC"</em> to a validated, staged, and deployable migration plan—with advisory, architecture, and implementation support.
    </p>
    <div class="home-cta-band__actions">
      <a href="/contact/" class="hero-button">Schedule a Consultation</a>
      <a href="/pqc-readiness/" class="hero-secondary">Check PQC Readiness</a>
      <a href="/research/" class="hero-secondary">View Our Research</a>
    </div>
  </section>

</div>
