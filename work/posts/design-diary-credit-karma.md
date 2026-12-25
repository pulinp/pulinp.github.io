---
title: The most important button in Credit Karma does not look like one
dek: A design diary entry on an app that removes friction almost everywhere, and hides its best feature.
category: Design Diary · UX Teardown
date: ISTM 680, Texas A&M, Fall 2023
hero: ../assets/images/article-1.png
original_href: ../assets/documents/Design_Diary_Part_1.pdf
original_label: Read the original design diary entry (PDF)
---

The first thing you see in Credit Karma is your score, on a meter. Tap the meter and you get the most useful part of the app: why the score is what it is. Nothing tells you to tap.

This is the first entry in a design diary for a Human-Computer Interaction class at Texas A&M. Each week I read an app I use against the ideas we had just covered: discoverability, feedback, conceptual models, affordance and constraints. I started with this one because I have been careful about my credit since my first card in India.

## The job behind the score

Credit Karma's surface job is "check your score." The real job is broader: credit monitoring, financial education, personalized offers, and, for someone like me who opened my first credit line in a different country's banking system, a way to understand *why* a number moves the way it does. That's the lens I used walking through the app again, this time paying attention to the mechanics instead of just the outcome.

## Discoverability

The landing page has one obvious job: get you to check your score, and it puts sign-up and login front and center to do it. The mobile app mirrors that: a large sign-up button for new users, a sign-in button for returning ones. Nothing is buried. The one place this breaks down is the credit score meter itself: it's the entry point into the deepest part of the app (the score breakdown), but visually it just reads as a static gauge. Nothing about it signals "tap me."

## Feedback

Every button press gets acknowledged: a loader appears the moment the app is fetching something, so you're never left wondering if a tap registered. There's haptic feedback layered on top of the visual cues, which matters more than it sounds like it should: it's the difference between an app that feels responsive and one that feels like it's thinking about it.

## Conceptual models

The splash screens explain the app before it asks for anything. They say what it's for and what you'll get out of it. That is a conceptual model handed to you up front rather than something you have to infer from poking around.

## Affordance and signifiers

Mostly strong: buttons and color do the job of telling you where to go. The exception is the same one from the discoverability section: the credit score meter looks like a readout, not a control. It's the single spot in the app where the visual design undersells what's interactive.

## Constraints, from a former mobile developer's eyes

This is the part that made me smile a little, because it's the kind of detail only another builder notices: the keyboard that pops up for phone number, SSN, and money fields is numeric-only. That's a small constraint, but it's the sort of thing that takes deliberate effort to get right, and it quietly prevents an entire category of input errors before they happen.

<figure class="post-fig">
<canvas class="cover" data-cover="design-diary-credit-karma-2" width="640" height="400" role="img" aria-label="A keyboard losing its letters until only numbers are left"></canvas>
<figcaption>The keyboard drops every key you can't use, so the mistake can't happen.</figcaption>
</figure>

## Where weak signals hide

Credit Karma's interface isn't flashy. It doesn't need to be. What it does well is remove friction at exactly the moments where friction would compound: getting in, understanding what you're looking at, and trusting that your input was received. The one gap is a main control that does not look like a control. Faults like that hide best in the parts people use every day.

Credit Karma has many jobs, so one weak control can hide. The next app has only one job: [Shazam's one button, and everything built to protect it](post.html?p=design-diary-shazam)
