---
title: The plainest page had the most problems
dek: Four live websites, two checking tools, and the faults my own eyes missed.
category: UX Research · Coursework
date: ISTM 624, Texas A&M, Fall 2022
hero: ../assets/images/project-3.png
original_href: ../assets/documents/Accessibility_Assessment.pdf
original_label: View the original assessment (PDF)
---

A page with little on it looks easy to use. The plainest of the four websites I checked had 257 flagged problems.

The assignment, for a systems analysis class at Texas A&M, was to pick four live sites, write down my own impression of how accessible each one was, and then run them through two checkers, AXE-Core 4.4.2 and WAVE.

## The four sites

| Site | My first read | Tool | Issues flagged |
|---|---|---|---|
| news.ycombinator.com | Minimal-looking but hard to use: tiny heading text, no indication of which nav tab is active, poor search placement | AXE-Core | 257 |
| foodnetwork.com | Overwhelming, ad-heavy, but with a real content hierarchy and a Walmart API integration for adding ingredients to a cart | AXE-Core + WAVE | 219 (AXE) |
| data.gov.in | Visually busy but well-organized: strong color contrast, clear search placement, hover states on every widget | WAVE | Broken ARIA references, low-contrast text on some sections |
| healthcare.gov | Minimal, available in 32 languages, ordered layout | AXE-Core + WAVE | 16 (AXE), the lowest of the four |

Hacker News reads as the most minimal of the four sites and scored the worst: 257 flagged issues, mostly low color contrast between article text and its timestamp/author subtext, a logo with no text alternative behind its link, an unlabeled search field, and multiple links sharing the same accessible name so a screen reader can't distinguish them. Healthcare.gov, by contrast, is similarly plain but scored dramatically better, in part because of deliberate structural choices (ordered layout, consistent ARIA usage) that don't show up to a sighted user scanning the page.

<figure class="post-fig">
<canvas class="cover" data-cover="usability-accessibility-2" width="640" height="400" role="img" aria-label="Two plain web pages, one covered in flagged issues and one with few"></canvas>
<figcaption>Two pages that both look plain. AXE flagged 257 issues in one and 16 in the other.</figcaption>
</figure>

## Where the tools disagree, and why that's useful

AXE-Core only surfaces what's broken. WAVE surfaces both the breakage and what's already implemented well: which ARIA tags are present, where the structural hierarchy is solid, which alternative text is doing its job. Running both on Food Network made that difference concrete: AXE flagged 219 issues around ARIA attributes, unlabeled frames, and low-contrast text (the pricing text inside the Walmart widget was nearly unreadable), while WAVE additionally credited the site for the accessibility work it had gotten right. That makes AXE better suited to someone already building (a straight punch list) and WAVE better suited to someone still learning what "accessible" looks like in practice, since it shows the positive examples alongside the failures.

## What carried across all four

A few failure modes showed up regardless of how different the sites otherwise were: missing or broken ARIA landmarks, image-based logos and content with no text alternative, and color-contrast choices that read fine to me on a first pass but that the tools caught immediately. That last point is what I kept: my own eyes, without an impairment to account for, are a poor accessibility check. The tools exist because a general user's read of "this seems fine" and a screen-reader user's experience of the same page can diverge completely, and none of the four sites was free of that gap.

A page can look simple and still leave someone out. So can a helpful guess: [Skyscanner guessed where I was, and I needed to be somewhere else](post.html?p=the-helpful-default)
