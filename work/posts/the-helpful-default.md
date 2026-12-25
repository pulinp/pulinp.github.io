---
title: Skyscanner guessed where I was, and I needed to be somewhere else
dek: A filled-in departure city saves most travelers a step. It is less help when your trip starts in another city.
category: Design Diary · UX Teardown
date: ISTM 680, Texas A&M
---

I was in Atlanta and needed a flight from Miami to Atlanta. I was booking the outbound and return legs separately to get a better price, so this search began in a city I was not in.

Skyscanner had already decided where I was starting from. It read my location and filled it in.

I wrote about it in a journal for a Human-Computer Interaction class at Texas A&M. I compared Skyscanner with Expedia on one ordinary task. Both apps may have changed since, so read this as a note on the versions I used then.

## The default

Filling in the departure city is a good idea. Most trips start where you are. It removes a step and some typing, and I said so in the journal.

Jakob Nielsen made the case years ago. [Fill in the most common value](https://www.nngroup.com/articles/the-power-of-defaults/) when you can work it out in advance. It saves effort, and it shows people what kind of answer belongs in the field.

The trouble is who gets left out. A default is a guess about the usual case. When you are the unusual case, the guess is wrong, and nothing on the screen tells you so.

## One box, no label

A wrong default is easy to survive if you can see it. This is where the mobile version let me down.

It asked me for a single location. It did not say whether that was where I was leaving from or where I was going. I did not stop to check which field I was filling in, and I got more confused from there.

Two small things met. Skyscanner had answered one question for me. Then it asked the other without saying which one it was. Either alone would have been a minor annoyance.

## Two boxes are easier than one

Expedia let me set both ends of the trip, departure and arrival. That is all it did better, and it was enough.

Two labeled boxes match the way people think about a flight: from here, to there. You can see both at once, so a wrong city stands out against the right one. A single box makes you hold the other half in your head.

## Color as an answer

Choosing dates on the desktop sites went the other way. Skyscanner colored its calendar by price, with green for cheaper days and red and orange for more expensive ones. If your dates can move, you see where to look before reading a single fare.

Expedia had no colors. It showed the lowest price for each day beside its neighbors, which is plainer and more exact.

I noted that the colors make price differences quick to spot. There is a catch I did not write down then: some people cannot tell red from green. The web accessibility guidelines ask that [color is never the only way information is given](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html). A colored calendar with the price printed on each day serves both kinds of reader.

## What a good guess owes you

I would keep the filled-in city. I would add three things.

**Say that it is a guess.** "Leaving from Atlanta, based on your location" takes one line.

**Keep the question visible.** The word From should stay on the screen after the box is filled.

**Make it cheap to correct.** One tap to clear it, with the other end of the trip still in view.

These cost the usual traveler nothing. They only matter on the day the guess is wrong.

I think about this more now that software guesses more. An assistant that fills in a form, a date or a recipient is offering a default too. The better its guesses get, the less carefully people check them. So the wrong one has to be easy to see.

For an app that prevents a mistake before it starts, see [the Airbnb entry in my design diary](post.html?p=design-diary-airbnb).
