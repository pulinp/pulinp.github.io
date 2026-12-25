---
title: What Instacart could do for a cafe owner
dek: A product exercise: one small-business customer, three features, and the numbers that would say stop.
category: Product Strategy · Case Study
date: Product exercise, November 2024
hero: ../assets/images/project-26.png
original_href: ../assets/documents/APMInstacart.pdf
original_label: Read the full case study (PDF)
---

A cafe owner runs out of cups on a Tuesday. They could order more on Instacart, but the app was built for a family's groceries.

I wrote this product exercise about that customer. The task was to grow Instacart's business segment, and the person I kept in view was Marco, a cafe owner working alone, who needs to restock cheaply and sometimes at the last minute.

## Anchoring on a North Star, not a feature list

The North Star Metric is "Growing Business Customers," which sounds obvious until you map out how many sides of the marketplace that touches: the business customers themselves, but also the retailers who need deeper integration to serve them, and the advertisers who want to reach them at volume.

## Three features, scored with RICE

| Feature | Reach | Impact | Confidence | Effort | Score |
|---|---|---|---|---|---|
| Bulk Save | 9 | 8 | 9 | 4 | 162.0 |
| Frequency Optimizer & Cost Saver Dashboard | 7 | 6 | 7 | 5 | 58.8 |
| Menu Scan (AI list generator) | 5 | 8 | 6 | 8 | 30.0 |

<figure class="post-fig">
<canvas class="cover" data-cover="apm-instacart-2" width="640" height="400" role="img" aria-label="Three scores compared, with Bulk Save far ahead"></canvas>
<figcaption>The same three scores, side by side: 162, 58.8 and 30.</figcaption>
</figure>

**Bulk Save** auto-applies a discount once a target quantity is reached, with a visible badge marking eligible products. It is low effort and high confidence, and it feeds itself: it boosts retailer demand and creates a natural advertising surface for bulk-eligible products at the same time. **Frequency Optimizer & Cost Saver Dashboard** helps businesses see how adjusting order cadence unlocks bulk or auto-order savings. **Menu Scan** lets restaurants generate a tailored order list by scanning a menu, an early, practical use of Instacart's own GPT integration to remove the friction of building a list from scratch. Bulk Save wins the prioritization clearly: widest reach, lowest effort, highest confidence.

## Go-to-market for the winning feature

The plan splits cleanly into product-led and sales-led channels. On the product side, a visible Bulk Save badge and proactive nudges ("Add 5 more to avail bulk discount") do the selling inside the product itself. On the sales side: targeted email and in-app notifications, social proof from early-access business testimonials, and a reach strategy built on geographic segmentation plus identifying high-volume personal-account users who look like they'd convert to business accounts. The positioning statement makes the differentiation explicit: *"With our Bulk Save feature you're not just buying in bulk but saving in bulk too... our automatic discount application and visible Bulk Save icon allow you to instantly recognize and take advantage of savings opportunities without the guesswork."*

## How I would know if it worked

The hypothesis is specific and falsifiable: a Bulk Save feature that auto-applies bulk discounts increases both business-user acquisition and average order value. Testing that combines usability interviews on the prototype, A/B testing to isolate the discount's effect on order behavior, and funnel analytics to catch where users drop off between browsing and checkout. On the metrics side, the plan tracks the expected wins (order value, adoption rate, usage rate, retention, DAU/MAU) alongside the metrics that would catch it going wrong: CAC versus LTV, to check the feature isn't just buying growth at an unsustainable cost.

## Guardrails, because a discount feature can backfire quietly

The risk section sets limits: perfect order rate has to hold as volume increases, margin impact has to stay within bounds so the discounts don't erode the business case, and there's an explicit watch for customers becoming over-reliant on bulk buying in a way that distorts demand forecasting. The response plan if any of that trips (phased rollout, a structured data review, and a defined path to restructure or communicate differently) is built in from the start rather than left as a "we'll figure it out" afterthought.
