---
title: At a startup, decide early what the software should not do yet
dek: What we automated, what we left to a person, and what a product team has to decide early.
category: Selected Work · AI · Agent Systems
date: VYBD.AI (formerly BulkMagic), 2025 to 2026
original_href: mailto:pulinpprabhu@gmail.com?subject=Walkthrough%3A%20VYBD%20platform
original_label: Ask for a walkthrough
---

A startup can always think of one more thing to automate. The harder question is what to leave to a person, what to leave blank and what to leave for later.

I was Founding Product and Program Manager at VYBD.AI, which used to be called BulkMagic. Founders were collecting market data, competitor prices and location clues by hand. Supplier onboarding ran on email and took three to four weeks.

Engineers built the agents. I led product and program work on the research agent, wrote the requirements for matching suppliers to warehouses, and shared ownership of platform and integration with a colleague.

<dl class="stats">
<div><dt>8 weeks</dt><dd>for a market decision, down from 6 months</dd></div>
<div><dt>85%</dt><dd>accuracy from the research agent</dd></div>
<div><dt>60%</dt><dd>less time to onboard a vendor</dd></div>
<div><dt>40%</dt><dd>fewer manual gaps in seller operations</dd></div>
</dl>

## Leave a blank

The research agent took a brand, a niche, a price range and a place, and returned a market report. The team split the work between two agents. One covered the market. The other covered competitors and launch cities.

The split let the team replace one part at a time. Competitor and city results began as fixed samples, and live versions replaced them.

The best page in the specification says what to do when a number cannot be found: leave it out, and say so.

<figure class="post-fig">
<canvas class="cover" data-cover="work-ai-agent-marketplace-2" width="640" height="400" role="img" aria-label="Two research agents in a row; the second has one missing box, marked as unavailable"></canvas>
<figcaption>Two agents, one after the other. A gap is labeled, so the reader can see it.</figcaption>
</figure>

## Leave it to a person

A later platform design sorted every agent action into one of three levels. Some the agent could do alone. Some a person reviewed afterwards. Some waited for a yes.

## Leave it for the next phase

The supplier platform connected onboarding, document review and shipment tracking. A person would still review each document, and in the first release a person would also match each supplier to a warehouse. The target was a working supplier within 72 hours of approval.

## Stop retrying

By August 2025 the cloud team was overloaded, so adding a system meant choosing between systems. When the referral program could not move, the team stopped retrying and prepared the work that could start later.

## Write the rule down early

Splitting the research made failures easier to locate. It did not make every failure harmless. The specification let a run continue without city rankings, and told it to stop if there was no trusted source for the market data.

Someone has to write that kind of line down before the demo looks good.
