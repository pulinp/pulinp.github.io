---
title: The useful rules live in the path where something goes wrong
dek: Three use cases and twelve user stories for a theater box office, and what each format made me notice.
category: Systems Design · Coursework
date: ISTM 624, Texas A&M, Fall 2022
original_href: ../assets/documents/Use_Cases.pdf
original_label: View the original use case document (PDF)
---

A caller wants two seats and wants to pay cash. They are on the phone, so they cannot pay now. Do you hold the seats? For how long?

A description of a normal sale never gets that far.

In a systems analysis class I specified a theater booking system twice, in two formats. The first was use cases. A use case names a person, what starts the task, the normal steps, and then the alternative steps for when something goes wrong. That last part held most of the value.

## On the phone

The first use case belongs to a sales representative. The customer cannot see the screen, so the representative has to see for them: live seats, offers, an invoice.

Three things can go wrong, and each needs an answer.

- There are no seats at that time. Offer another show, and keep the caller.
- The discount code does not change the price. Try another code.
- The caller wants to pay cash. Hold the seat with a partial ticket for four days, then let it go.

<figure class="post-fig">
<canvas class="cover" data-cover="understanding-use-cases-2" width="640" height="400" role="img" aria-label="A seat held for four days, then released"></canvas>
<figcaption>A seat to be paid for in cash is held for four days, then let go.</figcaption>
</figure>

Four days is a business rule. It affects income, staff and other customers. It would have been easy to leave it as something everyone assumed.

## On the website, and in the office

The second use case is the customer booking alone. If a payment fails, they can try other details without starting again.

The third is the manager, who books nothing. They pick a period, look at sales, choose a chart and download it.

I made a mistake in that one. I copied the results from the customer's use case, so mine says the manager ends up with a ticket. The format has a box for "what is true at the end", and a box can be filled in without thinking.

## The same system, as stories

Later in the course I wrote the same kind of system as [user stories](../assets/documents/Personas_User_Stories.pdf): twelve of them, for a manager, two kinds of representative and a customer. Each got an estimate in points.

The largest was not booking a seat. That was 6 points. Finding and downloading old receipts was 8.

<figure class="post-fig">
<canvas class="cover" data-cover="personas-user-stories-2" width="640" height="400" role="img" aria-label="Two story sizes compared: receipts at 8 points and booking at 6"></canvas>
<figcaption>Finding old receipts, at 8 points, outweighs booking the seat, at 6.</figcaption>
</figure>

Booking uses live data that the system needs anyway. A receipt has to be stored, found again and turned into a document, and nothing else on the list shares that work. The waitlist for performers also scored 6, for a similar reason: somebody has to keep it up to date.

When I moved these stories into a backlog, I changed six of the twelve estimates. A first estimate is a guess, and it should be easy to change.

## What each format is for

Stories are quick to write and easy to put in order. Use cases are slow, and they make you walk through the bad day. If I had time for only one careful page, I would spend it on the task where a mistake costs the most.

Both formats describe people. A later project began by talking to them: [Designing for students who want to help, not search](post.html?p=work-eventvol-overview).
