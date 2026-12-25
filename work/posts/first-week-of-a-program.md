---
title: Spend the first week of a program on questions, then on who decides
dek: A checklist for thinking through a large program before the plan hardens.
category: Problem Solving · Program Management
date: Working notes
---

The first week of a program feels slow, so people fill it with a plan. By Friday there is a timeline with colored bars. By the second month, half the bars rest on something nobody asked.

I have a page of notes for this moment. I wrote it while thinking through how I would approach a program for self-driving vehicles, with outside partners and a safety team. I have not run that program, or any self-driving program. I like it as a test, because it punishes vague planning, and most of the page works for ordinary software too. The notes are a list of questions and rules. The day-by-day order below is one way to use them.

## Days one and two: ask

Write the answers down, including "we do not know".

- **What is the end goal?** One sentence, without a feature in it.
- **Who are the users?** The buyer and the user are often different people.
- **What stage is this?** Research, pilot and production need different plans. Many arguments are two people assuming different stages.
- **What is the timeline, and who set it?**
- **How is success measured?** Safety, uptime, cost and dates pull against each other. Ask which one wins.
- **Who are the partners and stakeholders?** Include the ones who can stop the work.

Then write the problem in a few sentences and read it to everyone at once. Leave time for questions. The point is to hear the confusion now, while it is cheap.

## Day three: draw the borders

**What is shared, and what is custom?** When a program builds a platform and also serves a client, every request sits on one side or the other. If no one draws the line, each request becomes custom and the platform never arrives. Decide who rules on the doubtful ones.

**Where is it meant to work?** Self-driving teams have a precise term for this, the operational design domain. A [US proposed rule from 2025](https://www.govinfo.gov/content/pkg/FR-2025-01-15/pdf/2024-30854.pdf) describes it as the conditions a system is specifically designed to work in, such as place, weather and time of day. Every product has one. An expense tool may work for one country and one currency. Say so in week one, before a customer finds the edge.

**What happens when it fails?** The same document describes a safe state the vehicle can be brought to when a trip should not go on: stable and stopped. Ask for your version. It may be a read-only mode, a manual form or a phone number. If the answer is silence, that is your first risk.

## Day four: decide how decisions happen

This is the part I would never skip. A program with several partners will have conflicts, and the first one can easily come before anyone has agreed how to settle it.

- **Name who settles a conflict between partners.** Do it before there is one. In the first week it is a boring question. Later it is a personal one.
- **One contact on each side.** Two people, both allowed to say yes.
- **A weekly meeting across the teams.** Its job is to unblock.
- **A safety or quality review every two weeks,** starting now. A single review at the end can only say yes, or say no too late.
- **One shared board,** where anyone can see who is waiting for whom.
- **A date when requirements freeze.** Changes after it go through a decision, and the cost is written down.

These rules take time from people who want to build. A small team may need only the first and the last. I would still write down the first for a team of three.

## Day five: look for what cannot be hurried

Some things take as long as they take. Look for them before you draw the timeline.

- **Anything you have to order.** Hardware, contracts and security reviews have queues of their own.
- **How you will update it later.** If the product will live somewhere hard to reach, the update path is a first-phase item.
- **Whether the data can carry the plan.** Can the partner's systems take the volume? Does the test data look like the real world, including the ugly days?

Then write a short risk list. My notes stop at three. Give each an owner and the first sign that it is coming true.

Finish with the trade-offs. Write what you are choosing, what you are giving up, and who agreed.

## What the page looks like on Friday

1. The problem, in words the whole team has heard.
2. The measure that wins when two of them conflict.
3. What is in, what is out, and what happens when it fails.
4. Who decides, and by when requirements freeze.
5. Three risks, each with an owner.
6. The trade-offs, with names.

There is no timeline on that list. It comes next, and it will be quicker to argue about.

A project with good evidence, a fixed date and no rule for choosing between them: [the Denver baggage system](post.html?p=denver-schedule-said-no).
