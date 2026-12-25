---
title: When an agent can act, a wrong answer becomes a wrong action
dek: The written version of my webinar on building, securing and scaling AI agents, built around its five-step playbook.
category: Webinar · AI Agents · Enterprise
date: AllianceTek webinar, December 4, 2026
original_href: https://claude.ai/artifact/1skRzxkPPqswqGP435bzGE
original_label: See the slides
---

A copilot suggests an email. You read it, notice the wrong date, and fix it. The mistake cost you ten seconds.

An agent sends the email itself. The same mistake is now in someone's inbox.

That difference ran through a webinar I gave for AllianceTek on December 4, 2026, called Agents That Act. This is the short written version.

## From guessing to acting

A language model predicts the next word, adds it, and repeats. That leaves three limits. Its knowledge stops when training stops. It cannot see your private documents. When it does not know, it still produces something plausible.

Two additions change what it can do.

The first is retrieval, often called RAG. Before the model answers, the system looks up relevant passages in your own data and hands them over. A closed-book exam becomes an open-book one.

The second is tools. MCP, the Model Context Protocol, is a shared way to connect an AI app to other systems. An MCP server can offer actions the model may call, data the app can read, and templates a user can pick. The actions are the powerful part and the risky part, because the model decides when to use them.

Put a model in a loop with tools and you have an agent. It thinks, acts, checks the result, and repeats until the goal is met. My example was booking a team offsite: find venues, check calendars, hold the best one. Then it stops and waits for a person to approve.

## Three ways the connection goes wrong

An agent only knows what its connections give it. I showed three causes of bad results:

- **Vague tool descriptions.** The model picks the wrong tool, or fills in the wrong inputs.
- **Stale or unscoped data.** Answers come from old records, or from ones this user should not see.
- **No authentication.** Anyone who finds the server can use it.

The third is common. My slide said 38.7% of public MCP servers require no authentication. The slide credited DreamFactory, whose own page credits [an analysis by Bloomberry](https://bloomberry.com/blog/we-analyzed-1400-mcp-servers-heres-what-we-learned/), and it covers only the servers where the author could tell which method was used. The point stands, with that condition attached.

## Five steps, in this order

The core of the session was a playbook:

1. **Scope.** Grant only the actions this task needs.
2. **Approve.** A human confirms every step that cannot be undone.
3. **Gate.** Each release passes tests and design review.
4. **Log.** Record every action the agent takes.
5. **Ship.** Add features only once safety passes.

The order is the argument. Safety is a requirement for release, and a review at the end comes too late to be one.

In a single run, two of these sit between the plan and the action. First a scope check: is this allowed for this task? Then approval: does a person agree to the part that cannot be undone? The log runs underneath all of it.

Security guidance points the same way. OWASP, a non-profit that publishes security guidance, lists [excessive agency](https://genai.owasp.org/llmrisk/llm062025-excessive-agency/) among its risks for AI applications. It names three root causes: too much functionality, too many permissions, and too much autonomy. Scope answers the first two. Approval answers the third.

## Which steps need a person?

My takeaways slide said to keep a human on every action. The playbook, and my own notes under that slide, said only what cannot be undone. The second is the one I would build.

If a person must approve everything, approval turns into a reflex. Looking something up can run and be logged. Sending, paying and deleting should wait.

So the useful work is sorting. List what the agent can do, and mark what cannot be undone. The marked items wait for a person.

## Start with one action

Pick one thing your agent does today. Ask who allowed it, whether it can be undone, and where it is written down. If one of those has no answer, you know what to work on before the next feature.

If you are deciding what your own agent may do, [I would like to hear about it](../contact/form.html?for=speaking).
