---
title: Shazam's one button, and everything built to protect it
dek: An app with one job gives a weak design choice nowhere to hide.
category: Design Diary · UX Teardown
date: ISTM 680, Texas A&M, Fall 2023
hero: ../assets/images/article-4.png
original_href: ../assets/documents/Design_Diary_Part_4.pdf
original_label: Read the original design diary entry (PDF)
---

A song is playing at a party. Half the room knows the tune and nobody knows the name. In a minute it will be over.

That is the whole problem Shazam solves, and it is why the app is one large button. I have used it since a gathering much like that one, on my phone and on my watch. For my design diary I wanted to see what keeps something that simple from getting in its own way.

## Affordance and signifiers, concentrated in one place

Shazam's whole interface is organized around a single, unmistakable button. It's large, high-contrast, and dead center. There's no ambiguity about what it does or where to find it. What impressed me more was how that same centered, prominent treatment carries over to secondary actions: opening a track in your streaming app, saving it to your library.

<figure class="post-fig">
<canvas class="cover" data-cover="design-diary-shazam-2" width="640" height="400" role="img" aria-label="One large button in the middle with six records around it"></canvas>
<figcaption>One button in the middle, and the half a dozen songs it caught for me at one party.</figcaption>
</figure>

## Discoverability

Beyond the main button, "My Music" and search are clearly labeled and easy to find. The detail that stood out to me as a former mobile developer: the moment a song is identified, the lyrics button does a pop-up animation that grabs your attention and pulls you toward it. It's a small piece of motion design doing the job that a tutorial or tooltip would otherwise have to do.

## Feedback

This is where Shazam does its best work. While it's listening, a waveform animation shows it's actively processing. The moment it identifies a track, there's haptic feedback paired with a bright, attention-grabbing color transition before the song name resolves, feedback that's both functional (confirming the action worked) and a little theatrical (adding a beat of anticipation). Even outside the core flow, notification-style feedback is used consistently to convey status.

## Conceptual models

Splash screens and in-app explainer moments consistently set expectations before asking for action. You're told what a feature does and why you'd want it before you're asked to use it, which is a small thing that adds up across a whole app.

## Nowhere to hide

Shazam is a useful case study precisely because it does one thing. There's no roadmap complexity to hide behind: if the core interaction isn't fast, obvious, and satisfying, the app has no reason to exist. Every design choice I found, from the button's centering to the waveform animation to the lyrics pop-up, is in service of that one interaction being unmissable and rewarding. One job makes an interface easy to judge.

One job is easy to explain. The next app sells an idea that is not: [Airbnb explains everything except what it is](post.html?p=design-diary-airbnb)
