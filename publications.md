---
layout: page
title: Publications
permalink: /publications/
eyebrow: Papers · Talks · Press
description: "Papers, talks, and press from the Offensive AI Lab on LLM and AI agent security, prompt injection, deepfakes, and adversarial ML at USENIX, NDSS, and ICLR."
lead: 'Selected papers, talks, and press coverage from the lab. For a complete, up-to-date list, see Dr. Mirsky&rsquo;s <a href="https://scholar.google.co.il/citations?user=A0LUsmUAAAAJ&amp;hl=en">Google Scholar</a>.'
last_modified_at: 2026-12-18 # bump when you edit this page (tells Google via the sitemap)
---

{%- comment -%}
  Keep "## Academic Articles" followed directly by the Markdown list: Dr. Mirsky's personal site
  (ymirsky.github.io, assets/js/lab-sync.js) reads that heading and list to merge new lab papers.
  Each item: [Title](link) Authors. Venue Year. `Badge` `Badge` [Project page &rarr;](...)
  In the browser the list is re-rendered grouped by year, with filters (_includes/pub-list.html).
{%- endcomment -%}

## Academic Articles

- [Who Owns This Agent? Tracing AI Agents Back to Their Owners](https://arxiv.org/abs/2605.16035). Ruben Chocron, Doron Ben Chayim, Eyal Lenga, Gilad Gressel, Alina Oprea, Yisroel Mirsky. USENIX Security 2027. `Rank A*` [Project page &rarr;]({{site.baseurl}}/agent-attribution/)
- [PRISM: Recovering Instruction Sets from Language Model Activations](https://arxiv.org/pdf/2606.09563). Gilad Gressel, Rahul Pankajakshan, Julia Diament, Efim Hudis, Krishnashree Achuthan, Yisroel Mirsky. EMNLP 2026. `Rank A*` [Project page &rarr;]({{site.baseurl}}/prism/)
- [Know Your Agent: Reconnaissance-Driven Pentesting of AI Agents](https://arxiv.org/pdf/2607.19837). Or Zion Eliav, Eyal Lenga, Shir Bernstein, Yisroel Mirsky. ACSAC 2026. `Rank A` [Project page &rarr;]({{site.baseurl}}/research/know-your-agent/)
- [Love, Lies, and Language Models: Investigating AI's Role in Romance-Baiting Scams](https://www.usenix.org/conference/usenixsecurity26/presentation/gressel). Gilad Gressel, Rahul Pankajakshan, Shir Rozenfeld, Ling Li, Ivan Franceschini, Krishnashree Achuthan, Yisroel Mirsky. USENIX Security 2026. `Rank A*` `Runner-up Distinguished Paper Award` [Project page &rarr;]({{site.baseurl}}/love-lies/)
- [GAVEL: Towards rule-based safety through activation monitoring](https://arxiv.org/pdf/2601.19768). Shir Rozenfeld, Rahul Pankajakshan, Itay Zloczower, Eyal Lenga, Gilad Gressel, Yisroel Mirsky. ICLR 2026. `Rank A*` [Project page &rarr;]({{site.baseurl}}/research/gavel/)
- [Memory Backdoor Attacks on Neural Networks](https://arxiv.org/pdf/2411.14516). Eden Luzon, Roy Weiss, Torsten Krauss, Alexandra Dimitrienko, Yisroel Mirsky.  NDSS 2026. `Rank A*`
- [Trust Me, I Know This Function: Hijacking LLM Static Analysis using Bias](https://arxiv.org/pdf/2508.17361) Shir Bernstein, David Beste, Daniel Ayzenshteyn, Lea Schönherr, Yisroel Mirsky.  NDSS 2026. `Rank A*` [Project page &rarr;]({{site.baseurl}}/research/trust-me/)
- [Boundary Sampling for Efficient Model Extraction](https://dl.acm.org/doi/pdf/10.1145/3834856) Doron Ben Chayim, Maor Biton Dor, Eyal Lenga, Yisroel Mirsky. ACM TIST. 2026 `Rank Q1`
- [Cloak, Honey, Trap: Proactive Defenses Against LLM Agents](https://www.usenix.org/system/files/usenixsecurity25-ayzenshteyn.pdf) D Ayzenshteyn, R Weiss, Y Mirsky. USENIX Security 2025 `Rank A*` [Project page &rarr;]({{site.baseurl}}/research/cloak-honey-trap/)
- [The Threat of Deepfake Fingerprints](https://dl.acm.org/doi/pdf/10.1145/3709022) Y Hacmon, K Gorelik, Y Mirsky. WDC, 2025 `Best Paper Award`
- [PEAS: A Strategy for Crafting Transferable Adversarial Examples](https://dl.acm.org/doi/pdf/10.1145/3763003) B Avraham, Y Mirsky. ACM TIST. 2025 `Rank Q1`.‏
- [Counter-Samples: A Stateless Strategy to Neutralize Black Box Adversarial Attacks](https://dl.acm.org/doi/pdf/10.1145/3744657) R Bokobza, Y Mirsky. ACM TIST. 2025 `Rank Q1`‏
- [What Was Your Prompt? A Remote Keylogging Attack on AI Assistants](https://www.usenix.org/conference/usenixsecurity24/presentation/weiss) R Weiss, D Ayzenshteyn, G Amit, Y Mirsky. USENIX Security 2024 `Rank A*` & DEF CON 32.
- [Efficient Model Extraction via Boundary Sampling](https://arxiv.org/pdf/2410.15429) Maor Biton Dor, Yisroel Mirsky. ACM AISec, 2024 `Best Paper Award`
- [Exploiting LLMs for Scam Automation: A Looming Threat](https://dl.acm.org/doi/pdf/10.1145/3660354.3660356) G Gressel, R Pankajakshan, Y Mirsky. WDC, 2024 `Best Paper Award`
- [Transpose Attack: Stealing Datasets with Bidirectional Training](https://www.ndss-symposium.org/ndss2024/) Guy Amit, Moshe Levy, Yisroel Mirsky. NDSS, 2024. `Rank A*`
- [VulChecker: Graph-based Vulnerability Localization in Source Code](https://www.usenix.org/conference/usenixsecurity23/presentation/mirsky) Yisroel Mirsky, George Macon, Michael Brown, Carter Yagemann, Matthew Pruett, Evan Downing, Sukarno Mertoguno, Wenke Lee. USENIX Security Symposium, 2023. `Rank A*`
- [Deepfake CAPTCHA: A Method for Preventing Fake Calls](https://dl.acm.org/doi/pdf/10.1145/3579856.3595801) Lior Yasur, Guy Frankovits, Fred M Grabovski, Yisroel Mirsky. ASIA CCS 2023. `Rank A`
- [The Threat of Offensive AI to Organizations](https://www.sciencedirect.com/science/article/pii/S0167404822003984) Yisroel Mirsky, Ambra Demontis, Jaidip Kotak, Ram Shankar, Deng Gelei, Liu Yang, Xiangyu Zhang, Maura Pintor, Wenke Lee, Yuval Elovici, Battista Biggio. Computers & Security 2022. `IF 5.1, 34/246, Q1`
- [DeepReflect: Discovering Malicious Functionality through Binary Reconstruction](https://www.usenix.org/system/files/sec21fall-downing.pdf) Evan Downing, Yisroel Mirsky, Kyuhong Park, and Wenke Lee.
  USENIX Security Symposium, 2021. `Rank A*`
- [Attacking Tesla Model Xs Autopilot Using Compromised Advertisement](https://www.ndss-symposium.org/wp-content/uploads/autosec2021_23004_paper.pdf) Ben Nassi, Yisroel Mirsky, Dudi Nassi, Raz Ben-Netanel, Oleg Drokin, and Yuval Elovici. Workshop on Automotive and Autonomous Vehicle Security (AutoSec), 2021. Co-located with NDSS.
- [The Creation and Detection of Deepfakes: A Survey](http://128.84.4.27/abs/2004.11138) Yisroel Mirsky, and Wenke Lee. ACM Computing Surveys (CSUR), 2020. `Rank Q1`
- [Phantom of the ADAS: Securing Advanced Driver-Assistance Systems from Split-Second Phantom Attacks](https://eprint.iacr.org/2020/085.pdf) Ben Nassi, Yisroel Mirsky, Dudi Nassi, Raz Ben-Netanel, Oleg Drokin, and Yuval Elovici. ACM Conference on Computer and Communications Security (CCS), 2020. `Rank A*`
- [CT-GAN: Malicious Tampering of 3D Medical Imagery using Deep Learning](https://www.usenix.org/system/files/sec19-mirsky_0.pdf) Yisroel Mirsky, Tom Mahler, Ilan Shelef, and Yuval Elovici. USENIX Security Symposium, 2019. `Rank A*`
- [DICOM images have been hacked! Now what?](https://www.ajronline.org/doi/abs/10.2214/AJR.19.21958) Benoit Desjardins, Yisroel Mirsky, Markel Picado Ortiz, Zeev Glozmand, Lawrence Tarbox, Robert Hornf, and Steven C. Horii. American Roentgen Ray Society (ARRS), American Journal of Roentgenology (AJR), 2019. `Rank Q1`

{% include pub-list.html %}

## Talks

<div class="video-grid">
  <div class="rvideo">
    <iframe src="https://www.youtube.com/embed/IUnmtDoyBvk" title="Stanford University - Real World AI Security 2026 - Yisroel Mirsky" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen loading="lazy"></iframe>
  </div>
  <div class="rvideo">
    <iframe src="https://www.youtube.com/embed/I1RqhGGRmHY" title="DEF CON 32 - Your AI Assistant has a Big Mouth: A New Side Channel Attack - Yisroel Mirsky" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen loading="lazy"></iframe>
  </div>
</div>

## In the Media

Our work has shaped research, policy, and public awareness of AI threats. Selected coverage:

<div class="featured-in">
  <span class="featured-in-label">Featured in</span>
  <a href="https://www.wired.com/story/ai-scammers-are-better-at-building-trust-than-humans/"><img src="{{ '/assets/logos/Wired.png' | relative_url }}" alt="WIRED"></a>
  <a href="https://www.washingtonpost.com/technology/2019/04/03/hospital-viruses-fake-cancerous-nodes-ct-scans-created-by-malware-trick-radiologists/"><img src="{{ '/assets/logos/wp.png' | relative_url }}" alt="The Washington Post"></a>
  <a href="https://www.forbes.com/sites/daveywinder/2019/04/05/malware-removes-cancer-tumors-from-ct-scans-and-fools-radiologists/"><img src="{{ '/assets/logos/forbes.png' | relative_url }}" alt="Forbes"></a>
  <a href="https://techcrunch.com/2020/01/10/medical-images-exposed-pacs/"><img src="{{ '/assets/logos/tc2.png' | relative_url }}" alt="TechCrunch"></a>
  <a href="https://arstechnica.com/security/2024/03/hackers-can-read-private-ai-assistant-chats-even-though-theyre-encrypted/"><img src="{{ '/assets/logos/arstechnica.png' | relative_url }}" alt="Ars Technica"></a>
  <a href="https://fortune.com/2022/09/03/live-deepfakes-detect-methods-zoom-fraud/?gbd367"><img src="{{ '/assets/logos/fortune.png' | relative_url }}" alt="Fortune"></a>
  <a href="https://www.protocol.com/enterprise/deepfake-voice-cyberattack-ai-audio"><img src="{{ '/assets/logos/protocol.png' | relative_url }}" alt="Protocol"></a>
</div>

<div class="press-list">
  <div class="press-item">
    <h3>AI in Romance-Baiting Scams <a class="press-project" href="{{ '/love-lies/' | relative_url }}">Project page &rarr;</a></h3>
    <div class="rpress">
      <a href="https://www.wired.com/story/ai-scammers-are-better-at-building-trust-than-humans/">WIRED</a>
      <a href="https://9to5mac.com/2026/07/30/ai-chatbots-are-now-better-than-humans-at-romance-scams-and-thats-scary/">9to5Mac</a>
      <a href="https://www.scworld.com/brief/ai-chatbots-outperform-humans-in-building-trust-for-scams">SC Media</a>
      <a href="https://www.accountingtoday.com/news/study-finds-bots-2-5x-more-effective-scammers-than-humans">Accounting Today</a>
      <a href="https://www.helpnetsecurity.com/2025/12/29/llms-romance-baiting-scams-study/">Help Net Security</a>
      <a href="https://www.bitdefender.com/en-us/blog/hotforsecurity/new-research-shows-how-ai-is-powering-romance-baiting-scams">Bitdefender</a>
      <a href="https://blog.knowbe4.com/ai-chatbots-outperform-humans-at-building-trust-in-scams">KnowBe4</a>
    </div>
  </div>
  <div class="press-item">
    <h3>Preventing Deepfake Calls</h3>
    <div class="rpress">
      <a href="https://www.theregister.com/2025/06/19/voice_altering_vishing_jammer/">The Register</a>
    </div>
  </div>
  <div class="press-item">
    <h3>Security of AI Assistants</h3>
    <div class="rpress">
      <a href="https://arstechnica.com/security/2024/03/hackers-can-read-private-ai-assistant-chats-even-though-theyre-encrypted/">Ars Technica</a>
      <a href="https://blog.cloudflare.com/ai-side-channel-attack-mitigated">Cloudflare</a>
      <a href="https://www.theregister.com/2024/03/18/chatgpt_sidechannel_attack_has_easy/">The Register</a>
    </div>
  </div>
  <div class="press-item">
    <h3>Voice Deepfakes</h3>
    <div class="rpress">
      <a href="https://www.protocol.com/enterprise/deepfake-voice-cyberattack-ai-audio">Protocol</a>
      <a href="https://fortune.com/2022/09/03/live-deepfakes-detect-methods-zoom-fraud/?gbd367">Fortune</a>
    </div>
  </div>
  <div class="press-item">
    <h3>Phantom Attacks on Driver-Assistance Systems</h3>
    <div class="rpress">
      <a href="https://www.wired.com/story/tesla-model-x-autopilot-phantom-images/">WIRED</a>
      <a href="https://arstechnica.com/cars/2020/01/how-a-300-projector-can-fool-teslas-autopilot/">Ars Technica</a>
      <a href="https://www.zdnet.com/article/tesla-and-other-autopilot-driven-cars-tricked-with-2d-projections/">ZDNet</a>
      <a href="https://threatpost.com/tesla-autopilot-duped-by-phantom-images/152491/">Threatpost</a>
      <a href="https://blog.deeplearning.ai/blog/the-batch-hotter-dating-profiles-pandas-in-love-compute-for-coronavirus-deepfake-detection-self-driving-cars-run-amok">deeplearning.ai</a>
      <a href="https://www.motortrend.com/news/tesla-autopilot-mobileye-driver-assist-tricked/">Motor Trend</a>
    </div>
  </div>
  <div class="press-item">
    <h3>Deepfakes in Medical Scans</h3>
    <div class="rpress">
      <a href="https://www.washingtonpost.com/technology/2019/04/03/hospital-viruses-fake-cancerous-nodes-ct-scans-created-by-malware-trick-radiologists/">The Washington Post</a>
      <a href="https://www.forbes.com/sites/daveywinder/2019/04/05/malware-removes-cancer-tumors-from-ct-scans-and-fools-radiologists/">Forbes</a>
      <a href="https://www.bbc.com/news/technology-47812475">BBC</a>
      <a href="https://www.engadget.com/2019-04-03-malware-cancerous-nodes-ct-mri-scans.html">Engadget</a>
      <a href="https://www.pcmag.com/news/malware-can-add-or-remove-cancer-cells-to-ct-scans">PCMag</a>
      <a href="https://techcrunch.com/2020/01/10/medical-images-exposed-pacs/">TechCrunch</a>
      <a href="https://gizmodo.com/researchers-demonstrate-malware-that-can-trick-doctors-1833786672">Gizmodo</a>
    </div>
  </div>
</div>
