---
title: Designing for students who want to help, not search
dek: How five of us went from eight interviews to a prototype for finding volunteer events, with the documents behind each step.
category: Selected Work · Craft · HCI Research
date: Texas A&M, ISTM 631, Spring 2024
original_href: https://www.figma.com/design/kU1lP7jj6VxZWP5EI03KVE/ISDD-EVENTS-APP?node-id=696-23686&t=TYiX8gSBBkmd7BgE-1
original_label: Open the Figma prototype
---

Plenty of students would like to volunteer. The opportunities are scattered, they clash with classes, and some are hard to reach without a car. So a student who wants to help can still end up doing nothing.

EventVol is a prototype for that student. Five of us made it for a class at Texas A&M: Romit Bonkar, Vatsal Gabani, Aditya Naik, Gyandip Mallhi and me. I did one of the interviews, checked that our persona covered the problems we had heard, made the mid-fidelity wireframes, and built the high-fidelity prototype with Gyandip.

This is the full record, from first interview to test, with the documents linked. Most of our choices can be traced to a source, and I say so where they cannot.

## Start with eight people

We interviewed eight people, six students and two faculty. All of them were acquaintances, which limits what we can claim.

They were a mixed group: someone who likes agricultural research, a peer mentor, a student who ties volunteering to the 12th Man tradition. We sorted what they said into themes. They included small gestures, teaching and guidance, food and hunger, travel safety, and suggestions for the campus.

The student I spoke to raised getting around. The bus app was helpful. The weekend safe-ride service was hard to use and not well known. They wanted something with live updates, plus reminders and a link to the main campus app.

Transport was one theme among several. Our first problem statement had been about rides for students without a car. By the second report the problem was finding ways to serve.

## Give the problem one face

We put the research into one persona. Samuel Smith is 24, studies environmental science and wants to use it for others. The system for finding events is disorganized, his classes get in the way, and little matches his interests.

Then we mapped what volunteering might feel like, in five stages: awareness, exploration, engagement, involvement and reflection. The dip comes when a student has to commit to an organization they do not know. The end matters too. Someone who reflects on a good experience can bring in the next person. The map is our reading, in our words.

<figure class="post-fig">
<canvas class="cover" data-cover="work-eventvol-overview-2" width="640" height="400" role="img" aria-label="A line of feeling that dips and rises, then loops back to its start"></canvas>
<figcaption>Volunteering dips at the moment of committing. The end invites the next person in.</figcaption>
</figure>

*Sources: [Persona](https://drive.google.com/file/d/1h-BkgUbv341lxCqyg4re_tPaLyXIAkit/view?usp=drive_link), [Journey map](https://drive.google.com/file/d/1FBLzCwtyJ028QYNv9HljEnwnOxqpSDAY/view?usp=drive_link)*

## Look around, then think alone

Aditya and Romit did the competitor research, using a lightning demo of existing apps.

Then each of us made a mind map alone, before any group session. A group tends to settle on whatever is said first. Five separate maps show where people agree without having heard each other.

*Sources: [Competitor research](https://drive.google.com/file/d/19bJaPIW9ZhVdFds-B3cVMlMKOAPg7Pt9/view?usp=drive_link), [Ideation](https://drive.google.com/file/d/1cGXDkZYklMP8gJ-S5OH50T9KncUwSvfS/view?usp=drive_link)*

## Three flows, and a way back in each

We drew three flows.

- **Discovery.** Search or browse, read the details, register.
- **Feedback.** Rate a past event, then see what other volunteers said.
- **Transport.** Check your events, find a ride, confirm the pickup. Student volunteers could be the drivers.

Each flow has a point where the answer is no. The student does not like the first event. They do not want to leave feedback. No ride suits them. We drew where each no leads, so that none of them became a dead end.

*Sources: [Task flows](https://drive.google.com/file/d/1S0xLgKuwJ31zRyrbyG8hhBlpXyz-mr7B/view?usp=drive_link), [User flow](https://drive.google.com/file/d/1A3vlNbIub7T3kfOy3cXo1N1vMQZD3xlQ/view?usp=drive_link)*

## Draw it plainly first

I kept the wireframes plain: layout and structure, no final colors. A plain screen gets comments about where things sit. A finished one gets comments about the shade of blue.

One bottom bar ran through all three flows, so finding an event and getting to it felt like the same app. The reviewed wireframes became the Figma prototype. A style guide with one palette, one type scale and one set of icons kept five people's screens looking like one product.

*Sources: [Wireframes](https://drive.google.com/file/d/1XTk0RAyrYfnfbZfIv8-zLY3G5rvUKqsh/view?usp=drive_link), [Style guide](https://drive.google.com/file/d/1Nq078ma2Mkx9ldx_WJDgf_qbg-i-A8IN/view)*

## A small test, with three scores

Romit led the script, and Vatsal and Aditya ran the testing. Five people tried one task in each flow and rated how easy it was, from 1 to 5.

<dl class="stats">
<div><dt>4.2</dt><dd>finding and registering for an event</dd></div>
<div><dt>4.2</dt><dd>giving feedback</dd></div>
<div><dt>3.6</dt><dd>arranging transport</dd></div>
</dl>

Five people is enough to find problems and too few to prove a success. One problem was plain: there was no way to cancel a ride. We added a Cancel Ride button. Other changes came from comments in class, an accessibility review and our professor.

## What we ended with

We ended with a clickable prototype covering discovery, transport and feedback. It was a class project, and we did not launch it. What it shows is the path from a comment in an interview to a button on a screen, and the places where that path has gaps.

The biggest gap is transport. We first ranked it a "Could". It became a "Must" only in the final report, and we did not write down why.
