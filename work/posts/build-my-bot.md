---
title: Seven pages, redrawn while redrawing was cheap
dek: Wireframes, then a clickable mockup, for a shop that sells robot kits. The best decision came before the first page.
category: Systems Design · Coursework
date: ISTM 624, Texas A&M, Fall 2022
original_href: ../assets/documents/Build_My_Bot.pdf
original_label: View the original presentation
---

Move a filter panel in a drawing and it takes a minute. Move it in a finished website and everything built around it has to move too.

That is the case for drawing first, and I had a class assignment to practice it on. Build My Bot is a made-up online shop that sells whole robots, parts, classroom kits and larger kits for hobbyists. I drew it twice: first as [plain wireframes](../assets/documents/Wireframes.pdf), then as a clickable mockup in Figma.

## Agree on the corners first

Two rules came before any page. The logo sits in the same corner on every page, at the same wide shape. And every place that will hold a photo gets the same gray placeholder.

They sound too small to write down. Without them, seven pages drift into seven styles, and each fix has to be made seven times.

<figure class="post-fig">
<canvas class="cover" data-cover="understanding-wireframes-2" width="640" height="400" role="img" aria-label="Page wireframes with the logo in the same corner on each"></canvas>
<figcaption>Seven pages, one agreed corner: the logo never moves.</figcaption>
</figure>

## Start with why people come

The other thing to settle before drawing is why anyone would visit: buy something, check an old order, change a payment method, replace a damaged item, claim a warranty, track a delivery. Only the first of these is shopping. A design that thinks only about the sale forgets the rest.

## Where the pages had to decide

Most of the seven pages follow habits people already have: a landing page, login, sign-up. Four of them needed a choice.

- **Shop.** The catalog runs from a whole robot to a single part, so one way of narrowing it is not enough. There is a filter panel, a sort menu and a search box for filters.
- **Product.** The filters that brought you here stay visible, so going back does not lose your place.
- **Cart.** It suggests one more item, based on what is in the cart and what you bought before. That is the only page that asks for an algorithm.
- **Track order.** It shows a map, the last stop and a phone number for the carrier. You can cancel from the same page.

## Then make it click

In the mockup the pages are joined, so you can go from login to shop to cart to tracking. A gap between two pages is hard to see in separate drawings. It is obvious when you click and nothing sensible happens.

<figure class="post-fig">
<canvas class="cover" data-cover="build-my-bot-2" width="640" height="400" role="img" aria-label="Seven screens joined into one path"></canvas>
<figcaption>Seven screens joined into one path you can click through.</figcaption>
</figure>

The shop was never built, and it was never meant to be. The point was to find out where a design is still cheap to change, and to do the arguing there.
