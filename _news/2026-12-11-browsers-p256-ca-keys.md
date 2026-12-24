---
title: "Chrome, Edge, Windows, and Apple Set 2027 Dates to Stop Trusting P-256 Certificate Authority Keys"
description: "In December 2026 Google, Microsoft, and Apple published dates on which public certificate chains that use ECDSA P-256 CA keys will lose trust. P-384 is an interim step. It is not post-quantum authentication."
date: 2026-12-11
category: Industry
source_name: Chrome Security Team
source_title: "Keeping HTTPS Connections Safe in Chrome"
source_url: https://blog.google/security/keeping-https-connections-safe-in-chrome/
excerpt: "From 15 March 2027, Chrome and Edge plan to warn on sites whose public certificate chain includes an ECDSA P-256 CA key. Windows plans to remove trust in P-256 roots on 23 February 2027. Apple’s root-program policy sets the same March block, plus earlier issuance limits."
---

This is a **public-PKI trust change**, not a break of ECDSA and not a switch to post-quantum certificates. The keys at issue are the **certificate authority** keys that sign a chain. A site’s own leaf key is a separate question.

## What the primary notices say

**Chrome**, [3 December 2026, updated 11 December](https://blog.google/security/keeping-https-connections-safe-in-chrome/): as of **15 March 2027**, Chrome intends to stop trusting CA keys that use ECDSA P-256 in certificate chains that lead to a root in the **Chrome Root Store**. Affected sites will see a full-page interstitial. Chrome says the change does **not** block P-256 roots or intermediates in locally trusted private PKIs. Google asks operators to replace affected certificates, recommends a CA that is not using P-256 and ideally meets CNSA 1.0, and encourages hybrid ML-KEM key agreement (`X25519MLKEM768`). Chrome also says post-quantum authentication for the web still requires Merkle Tree Certificates, which it is working to support early in 2027.

**Microsoft Edge**, [4 December 2026](https://blogs.windows.com/msedgedev/2026/12/04/post-quantum-certificate-changes-coming-to-microsoft-edge/): by **15 March 2027**, Edge plans to stop trusting any site certificate that chains to a CA with an ECDSA P-256 key, including apps that use WebView2. Edge likewise recommends moving the server’s own key off P-256 and enabling hybrid ML-KEM now.

**Microsoft Trusted Root Program**, [4 December 2026](https://github.com/trustedrootprogram/program-requirements/blob/main/Announcements.md): Microsoft will remove trust in ECDSA P-256 **root** certificates. The stated dates are **Windows: 23 February 2027** and **Microsoft Edge: 15 March 2027**. Plans for other Microsoft products were still being evaluated. The root-program note is narrower than the Edge blog: it speaks of root certificates, while Edge’s blog covers any CA in the site’s chain.

**Apple Root Program Policy version 2.1**, effective **10 December 2026**: a CA owner must not sign a subordinate CA certificate, including a cross-certificate, that has an ECDSA P-256 key. From **15 January 2027**, a CA owner must not use a P-256 key to sign a subscriber certificate or precertificate. On **15 March 2027**, Apple will block CA certificates then in the Apple Root Program that have a P-256 key, for every trust purpose. The block does not depend on the subscriber certificate’s key.

## What operators should check

Inspect **every CA certificate in the chain**, including the root and any cross-certificate. Replacing only the leaf does not fix a P-256 intermediate. Moving a chain from P-256 to **P-384** restores classical trust under these notices. P-384 is **not** post-quantum. Hybrid key exchange protects recorded traffic against a later quantum break of classical key agreement. It does not replace the certificate signature.

**Primary sources:** [Chrome](https://blog.google/security/keeping-https-connections-safe-in-chrome/); [Edge](https://blogs.windows.com/msedgedev/2026/12/04/post-quantum-certificate-changes-coming-to-microsoft-edge/); [Microsoft Trusted Root Program](https://github.com/trustedrootprogram/program-requirements/blob/main/Announcements.md); [Apple Root Program Policy](https://github.com/apple/apple-root-program/blob/main/policy.md).
