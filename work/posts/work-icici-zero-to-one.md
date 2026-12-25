---
title: Building insurance apps that had to handle live policies
dek: What to fix first, and what to leave until later, when an app touches money and coverage.
category: Selected Work · Insurance · Mobile App
date: ICICI Lombard, 2021 to 2022
original_href: https://apps.apple.com/in/app/iltakecare-insurance-app/id1462026635
original_label: IL TakeCare on the App Store
---

If a shopping app breaks, someone waits a day for shoes. If an insurance app breaks, someone may not know whether they are covered. That changes what "good enough to launch" means.

ICICI Lombard is a general insurance company in India. It already had several apps when I arrived. Motor and health policies ran on separate sales systems, and the company wanted to bring them together on a phone.

I worked on two apps. IL TakeCare is for customers, and has more than 2 million users. [iPartner Pro](https://apps.apple.com/in/app/ipartner-pro/id1589043830), now listed as IL Nysa, is for the agents who sell the policies, and has 200,000.

## Where I started

I joined in February 2021 as a technology intern, and I was a developer first. My first project was an internal portal.

Then I moved to the app team and worked on some of its first screens: sign-up, login and the dashboard. By June 2021 those parts existed and the rest was still being built. I stayed with the company full time from that August until July 2022.

## What makes it hard

A new consumer app can launch rough and improve in public. An app that sells insurance has less room. A policy is a contract. A payment has to match a policy, and a policy has to be there on the day somebody needs it.

So the first questions are plain ones. Did the money arrive? Is the policy active? Can the customer prove it? None of these makes a good launch slide. Each one can lose a customer for good.

## Release it in steps

With a product like this, I would defend releasing one part at a time. Launch everything on one day and a fault can sit anywhere. Launch one part, check it, and then the next, and you know where to look. A problem also reaches fewer people.

<figure class="post-fig">
<canvas class="cover" data-cover="work-icici-zero-to-one-2" width="640" height="400" role="img" aria-label="Four steps going up, each appearing only after the one before it is checked"></canvas>
<figcaption>Each release has to pass its check before the next one appears.</figcaption>
</figure>

The cost is patience. A stepped release looks slower from outside, and someone always wants the whole thing at once.

## The order I would keep

Money first, proof of coverage second, new things to sell after that.
