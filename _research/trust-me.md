---
title: "Trust Me, I Know This Function"
short_title: Trust Me
seo_title: "Trust Me, I Know This Function: Hijacking LLM Static Analysis" # browser tab and Google result title
subtitle: "Hijacking LLM static analysis with Familiar Pattern Attacks."
description: "Familiar Pattern Attacks exploit an abstraction bias in LLMs: tiny, behavior-preserving edits to familiar code make models misread what a program does. They transfer across models and languages and fool commercial code agents. NDSS 2026."
date: 2026-02-23 # used for ordering only (newest first)
last_modified_at: 2026-12-23 # bump when you edit this page (sitemap "last modified" for Google)
image: /assets/images/trust-me-hero.jpg
hero_position: right center
thumb: /assets/images/trust-me-thumb.jpg
venues:
  - label: NDSS 2026
    note: Rank A*
    url: https://www.ndss-symposium.org/wp-content/uploads/2026-f2066-paper.pdf
links:
  - label: Read the Paper
    url: https://www.ndss-symposium.org/wp-content/uploads/2026-f2066-paper.pdf
    icon: paper
  - label: Code & FPA Samples
    url: https://github.com/ShirBernBGU/Trust-Me-I-Know-This-Function
    icon: code
  - label: arXiv
    url: https://arxiv.org/abs/2508.17361
    icon: link
authors:
  - Shir Bernstein
  - David Beste
  - Daniel Ayzenshteyn
  - Lea Schönherr
  - Yisroel Mirsky
topics: [AI Security]
bibtex: |
  @inproceedings{bernstein2026trust,
    title     = {Trust Me, {I} Know This Function: Hijacking {LLM} Static Analysis using Bias},
    author    = {Bernstein, Shir and Beste, David and Ayzenshteyn, Daniel and Sch{\"o}nherr, Lea and Mirsky, Yisroel},
    booktitle = {Network and Distributed System Security (NDSS) Symposium},
    year      = {2026},
    doi       = {10.14722/ndss.2026.242066}
  }
styles: [/assets/css/trust-me.css]
scripts: [/assets/js/trust-me.js]
funding: erc
---

## The Problem

LLMs are increasingly trusted to read code for us: reviewing pull requests, triaging vulnerabilities, summarizing repositories, and powering coding agents, often at a scale where no human checks the result. That trust assumes the model actually reads the code.

It often doesn't. When an LLM recognizes a familiar function, it falls back on what that code *usually* does and skips the details. You may catch yourself doing the same:

{::nomarkdown}
{% include trust-me/quiz.html %}
{:/nomarkdown}

Newer models catch many of these simple examples. The blind spot is still there, though, even in the strongest ones:

{::nomarkdown}
{% include trust-me/mythos.html %}
{:/nomarkdown}

## What Is a Familiar Pattern Attack?

<div class="tm-def">
  <p class="tm-def-k">Definition</p>
  <p>A <strong>Familiar Pattern Attack (FPA)</strong> hides a tiny, deterministic bug inside code an LLM knows well, then makes the program branch on the result. The model takes the wrong branch, while the program keeps behaving exactly as intended.</p>
  <p>It exploits an <strong>abstraction bias</strong>: LLMs overgeneralize familiar programming patterns and overlook small, meaningful changes in them.</p>
</div>

Whoever writes the code controls what the model *sees* without changing what the machine *does*. They can **add phantom logic**, which the LLM believes in but which never runs, or **hide real logic**, which always runs but which the LLM skips. Try both, then switch the bug off:

{::nomarkdown}
{% include trust-me/hijack.html %}
{:/nomarkdown}

## Finding the Patterns Automatically

Nobody has to write these by hand. Our generator needs only query access to a model: it picks a familiar function, makes one small edit, runs the code, and asks the LLM for the output. If the model gets it wrong, the pattern goes in the collection and can be dropped into other programs later.

{::nomarkdown}
{% include trust-me/miner.html %}
{:/nomarkdown}

A working pattern takes about 7 minutes and $0.38 to find on GPT-4o. Reasoning models cost more: about an hour and $3.67 on Gemini 2.5 Pro, and 4 to 7 hours and $11 to $13 on Claude Opus 4.1, GPT-o3, and GPT-5.

## It Works Across Models, Languages, and Warnings

We asked each model to predict the output of 50 programs, before and after the attack. On average, accuracy fell from **89% to 17%**.

{::nomarkdown}
{% include trust-me/results.html %}
{:/nomarkdown}

## It Fools Real Coding Agents

We injected patterns into files from 50 popular GitHub repositories and asked two commercial agents about the affected line. The attack fooled **Cursor 97%** and **GitHub Copilot 93%** of the time. Both ran GPT-5, a model we never used to create or test the patterns.

{::nomarkdown}
{% include trust-me/agents.html %}
{:/nomarkdown}

## It Doesn't Look Like an Attack

Obfuscated code looks strange, so a model gets suspicious and may run it to check. FPAs are small, readable, and ordinary. The model isn't confused by complexity; it is misled by its own confidence, so it sees no reason to look closer.

{::nomarkdown}
{% include trust-me/stealth.html %}
{:/nomarkdown}

## A Dual-Use Mechanism

The same bias that enables attacks can also protect code and content:

{::nomarkdown}
{% include trust-me/dualuse.html %}
{:/nomarkdown}

Protection works on code too. When we asked LLMs to rewrite a program so it looked like someone else's work, 84% of the rewrites still behaved correctly. With deception patterns inside, only 50% did.

<div class="rcallout">
  <strong>Takeaway:</strong> FPAs expose a structural weakness in LLM-based static analysis that prompt tuning and data filtering don't fix. For security-critical decisions, an LLM's reading of code shouldn't be trusted on its own; verify by running it.
</div>

## Code & Data

The generator, datasets, and FPA samples used in the paper are open source at [github.com/ShirBernBGU/Trust-Me-I-Know-This-Function](https://github.com/ShirBernBGU/Trust-Me-I-Know-This-Function). We disclosed the vulnerability to the affected LLM providers between August and November 2025.
