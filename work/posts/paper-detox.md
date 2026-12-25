---
title: Detox: finding the harsh word, then offering a kinder one
dek: Most moderation deletes a comment and explains nothing. We built a classifier that points at the problem and suggests what to say instead.
category: Published Paper · NLP · Trust and Safety
date: ICCCNT 2021, IIT Kharagpur
original_href: https://ieeexplore.ieee.org/abstract/document/9579846
original_label: Read the paper on IEEE Xplore
---

When a platform removes a toxic comment, the author usually learns nothing. The post is gone, the reason is vague, and any fair point inside it is gone too. Our paper starts from a different question: what if the writer saw the problem, and a better way to say it, before posting?

I presented this work at the 12th ICCCNT conference in July 2021. The paper is by Somil Jain, Garima Kaushik, me and Anand Godbole, who guided the project. The system does two jobs that earlier systems kept apart. It detects toxic language, and it suggests a replacement.

<dl class="stats four">
<div><dt>41,690</dt><dd>labeled tweets, from the two public datasets in the paper</dd></div>
<div><dt>145</dt><dd>signals read from each one</dd></div>
<div><dt>90.7%</dt><dd>accuracy sorting three ways, as reported</dd></div>
<div><dt>95.4%</dt><dd>accuracy sorting two ways, as reported</dd></div>
</dl>

## Why deleting is not enough

Manual moderation has three problems. It is a burden on the people who do it. It depends on their judgment, which can be biased even when they try to avoid it. And when it relies on user reports, the comment has already been seen and shared.

There is also a quieter cost. A comment can be toxic and still carry a point worth hearing. Taking it down loses both. So we aimed at the source: the moment of writing.

## What the model looks at

The paper describes two public Twitter datasets, one of 24,783 tweets and one of 16,907. The results I can trace in our saved code come from the first one. Each tweet was labeled hateful, offensive or clean. After removing links and usernames, splitting hashtags into words and reducing words to their roots, we pulled 145 signals from each tweet.

<figure class="post-fig">
<canvas class="cover" data-cover="paper-detox-2" width="640" height="400" role="img" aria-label="145 dots in three groups feed one of three labels"></canvas>
<figcaption>All 145 signals. Orange: 4 about punctuation and capitals. Grey: 4 about sentiment. Black: 137 individual words. Together they decide one of three labels.</figcaption>
</figure>

**How it is written.** Punctuation and capital letters carry tone. Here is the example from the paper:

<figure class="post-fig sample">
<p class="sample-line">She is a <mark>BAD</mark> <mark>PERSON</mark><mark>?</mark><mark>!!!!!</mark></p>
<table><thead><tr><th>Signal</th><th>Count</th></tr></thead><tbody><tr><td>Words in capitals</td><td>2</td></tr><tr><td>Question marks</td><td>1</td></tr><tr><td>Exclamation marks</td><td>5</td></tr><tr><td>Quotation marks</td><td>0</td></tr></tbody></table>
<figcaption>Four counts from one short sentence, before the model reads a single word for meaning.</figcaption>
</figure>

**How it feels.** We scored each tweet from very negative to very positive. Hate speech is nearly always negative, but plenty of negative writing is not hateful, so this signal only helps alongside the others.

**What it says.** 137 words appeared often enough in one class to count as signals of their own.

## Three labels are harder than two

We split the tweets 80/20 and compared several classifiers. In the paper, logistic regression came out ahead both times, though several others were close.

<figure class="post-fig">
<p class="chart-key"><span class="three">Hateful, offensive or clean</span><span class="two">Offensive or clean</span></p>
<svg class="dotplot" viewBox="0 34 640 218" role="img" aria-label="Accuracy by model. Logistic regression 90.73 percent three ways and 95.38 percent two ways. KNN 89.02 and 94.49. Random forest 88.78 and 93.94.">
<g class="grid"><path d="M150 44V222M270 44V222M390 44V222M510 44V222M630 44V222"/></g>
<g class="axis"><text x="150" y="244">84%</text><text x="270" y="244">88%</text><text x="390" y="244">92%</text><text x="510" y="244">96%</text><text x="626" y="244" text-anchor="end">100%</text></g>
<g class="names"><text x="0" y="79">Logistic regression</text><text x="0" y="138">KNN</text><text x="0" y="197">Random forest</text></g>
<g class="link"><path d="M351.9 74H491.4M300.6 133H464.7M293.4 192H448.2"/></g>
<g class="three"><circle cx="351.9" cy="74" r="8"><title>Logistic regression, three labels: 90.73%</title></circle><circle cx="300.6" cy="133" r="8"><title>KNN, three labels: 89.02%</title></circle><circle cx="293.4" cy="192" r="8"><title>Random forest, three labels: 88.78%</title></circle></g>
<g class="two"><circle cx="491.4" cy="74" r="8"><title>Logistic regression, two labels: 95.38%</title></circle><circle cx="464.7" cy="133" r="8"><title>KNN, two labels: 94.49%</title></circle><circle cx="448.2" cy="192" r="8"><title>Random forest, two labels: 93.94%</title></circle></g>
<g class="vals"><text x="338" y="79" text-anchor="end">90.7%</text><text x="287" y="138" text-anchor="end">89.0%</text><text x="280" y="197" text-anchor="end">88.8%</text><text x="505" y="79">95.4%</text><text x="479" y="138">94.5%</text><text x="462" y="197">93.9%</text></g>
</svg>
<figcaption>Accuracy as reported in the paper. In our saved code, logistic regression was scored on training tweets and the other two on held-out tweets. Re-run on held-out tweets in 2026, it gave about 90% and 95%. The scale starts at 84% so the differences are visible.</figcaption>
<details><summary>Show as a table</summary><table><thead><tr><th>Model</th><th>Three labels</th><th>Two labels</th></tr></thead><tbody><tr><td>Logistic regression</td><td>90.73%</td><td>95.38%</td></tr><tr><td>KNN</td><td>89.02%</td><td>94.49%</td></tr><tr><td>Random forest</td><td>88.78%</td><td>93.94%</td></tr></tbody></table></details>
</figure>

Two labels scored higher, which makes sense: the line between offensive and clean is clearer than the line between offensive and hateful. We still went forward with three. That distinction is where the nuance is, and it matters to the person being judged by it.

Accuracy hides a weak spot. Hateful tweets were rare in the data, and the three models we reported found about one in five of them at best. Answering "offensive" every time would already score about 77%.

For comparison, an earlier study that also combined sentiment, punctuation and word signals reported 78.4% on three labels and 87.4% on two. The two were not measured on the same test set, so read this as context.

## Finding the kinder word

Detection was half of it. For each explicitly toxic word, the system looks for something to offer in its place.

It uses WordNet, a large map of English that links words by meaning. We take the toxic word, find its senses, and climb one level to the broader idea above it. The words that live there are usually plainer and less loaded. One common insult, for example, can become "unpleasant person".

<figure class="post-fig">
<canvas class="cover" data-cover="detox-ladder" width="640" height="400" role="img" aria-label="A harsh word climbs through its meanings to a broader idea, where a gentler word is waiting"></canvas>
<figcaption>From one harsh word, up through its possible meanings, to a broader idea and a gentler way to say it.</figcaption>
</figure>

The output is a short report: how the text was classified, and what could replace the words that caused it. The writer decides what to do next.

## What it cannot do yet

Language changes in weeks and days, not years. A fixed list of 137 words and a fixed map of English will fall behind. The paper names that as a limitation, and as the most interesting thing to work on next.

Labels are the other weak point. People decide what counts as hateful, and they bring their own views. Combining two datasets helps, but it does not remove the problem.

The idea I still come back to is the order of events. Most safety systems act after the harm. This one speaks up before, explains itself, and leaves the choice with a person.
