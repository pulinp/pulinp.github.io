---
title: CouchDB writes its header twice, so a crash cannot take both
dek: How one database keeps its data safe by never overwriting anything, explained for a class.
category: Presentations · Databases
date: ISTM 622, Texas A&M, Fall 2022
original_href: https://docs.google.com/presentation/d/1nBECI42JrufiD6jdS3kxvzFVrMRkErzFda9Q-IJPLGM/edit?usp=sharing
original_label: View the original presentation
---

The power goes out while a database is saving. Half the record is written. What does the database believe when it wakes up?

Gopala Kala, Eswar Chaturvedula and I presented a technical walkthrough of CouchDB, and its answer to that question is the part worth keeping. CouchDB is an open-source database that stores documents as JSON and talks over ordinary web requests. Damien Katz started it in 2005, and it became an Apache project in 2008. Our session ended with a live demo: install it, create a database, add documents and views.

## Never overwrite

CouchDB does not change a record in place. It adds the new version at the end of the file. Each revision has its own ID, called `_rev`.

That gives readers something useful. Someone who started reading before a change can finish with a steady copy, without waiting for the writer. The formal name is multi-version concurrency control.

## Save in two steps

As the CouchDB documentation describes it, a save has two steps.

1. The document and its index updates are added to the file and flushed to disk.
2. The header, which tells the database where everything is, is written twice, in two identical chunks that together fill the first 4 kilobytes of the file.

If a crash happens in step one, the partial update is ignored on restart. If it happens in step two, a surviving copy of the previous header is used. Either way, the database opens to something whole.

<figure class="post-fig">
<canvas class="cover" data-cover="couchdb-2" width="640" height="400" role="img" aria-label="Two copies of a file header; one breaks and the other restores the file"></canvas>
<figcaption>The header is written twice. When one copy breaks, the other recovers the file.</figcaption>
</figure>

## The bill for never deleting

A file that only grows will fill up. CouchDB clears it with compaction: it copies the live data to a new file and drops what is stale. The database stays available while it runs.

Summaries follow the same idea. A view takes in only the documents that changed, so it does not start again from the beginning each time.

## When two copies disagree

CouchDB can run as several copies that sync later. If two of them change the same document, it does not quietly let one win and forget the other. It marks a conflict, so that someone can settle it.

You can also give the database a small function that looks at each change and accepts or refuses it before it is saved.

The other half of the same subject is what happens when two people write at the same moment: [making concurrent transactions behave as if they ran one at a time](post.html?p=two-phase-locking).
