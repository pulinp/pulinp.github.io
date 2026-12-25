---
title: Sales did not need another wiki. They needed to ask the source
dek: The answers existed. An MCP server made them reachable from the tool Sales already used.
category: Selected Work · Developer Platforms · AI
date: HireEZ, 2026
original_href: mailto:pulinpprabhu@gmail.com?subject=Walkthrough%3A%20MCP%20developer%20surface
original_label: Ask for a walkthrough
---

A salesperson is talking to a customer, and the customer asks: does the product support this? The answer exists. The salesperson cannot get to it, so they ask Product and wait.

At HireEZ, Sales and Account Management needed answers like that often. The facts lived in two places: a master database of features, and a set of documents that Engineering keeps current with each release. Neither was built for someone to search in the middle of a conversation.

So the question became a message to Product. Product was not the source either. It was a faster way to reach the source.

## The information was there

It is easy to see a problem like this and decide to write more documentation. That would have added a third place to look. Nothing was missing. It was out of reach of the people who needed it first.

That changes the job. You do not have to create an answer. You have to let more people ask for it.

## Put the answer where the question is

I built an MCP server on top of the internal integration dashboard. MCP, the Model Context Protocol, is [an open standard for connecting AI applications to other systems](https://modelcontextprotocol.io/docs/getting-started/intro). The server queries the feature database and the documents, and the answer appears inside Claude.

Sales already used Claude to think through a deal or draft a reply. There was no new tool to learn.

<figure class="post-fig">
<canvas class="cover" data-cover="work-mcp-developer-surface-2" width="640" height="400" role="img" aria-label="A question travels through two people on the old route, and straight to the source on the new one"></canvas>
<figcaption>The old route went through two people. The new one goes straight to the source.</figcaption>
</figure>

## What we did not build

There were other options: better internal search, a list of common questions, a Slack bot with prepared replies. Most of them would have been one more thing for somebody to keep up to date, and one more place for Sales to remember.

The server makes no second copy. It draws on the same source Engineering keeps current. When a document changes, the next answer can change with it.

## What to watch

A server like this is only as good as two things: the source, and the model's reading of it. If a document is out of date, the answer will be wrong and will still sound sure.

So any team building one has questions to settle first. Who may see which data? Does the answer say where it came from? What does it say when it finds nothing?

## What changed

Sales had to ask Product whether a feature existed. Now they can ask Claude, which reads the live source.

Making a source easy to ask raises a harder question: what should it say when the source is empty?
