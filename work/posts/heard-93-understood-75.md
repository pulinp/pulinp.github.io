---
title: Our model heard 93% and understood 75%
dek: Four students taught a network to label emotion in recorded speech. The gap between two scores is the most useful thing we made.
category: Student Project · Machine Learning · Evaluation
date: Sardar Patel Institute of Technology
---

Two numbers sit on the results slide of an old class project. Accuracy in training: 93%. Accuracy in validation: 75%.

If you were selling the model, you would say the first. If you were buying it, you would want the second, and then you would want to know how it was measured.

## What we built

The project was for a course on computational intelligence. There were four of us, three classmates and me.

The task was to listen to a short recording and choose a label such as happy, sad, angry or fearful.

We turned each clip into a picture of its sound, called a spectrogram, which shows how the energy at each pitch changes over time. One part of the network looked for small local patterns in that picture. A second part read those patterns in order, because emotion in a voice unfolds over a sentence.

The recordings came from a public dataset called RAVDESS. It has 24 professional actors, each speaking the same two sentences in different emotions.

## What the gap means

Training accuracy is the score on examples the model has already studied. Validation accuracy is the score on examples held back from it.

<dl class="stats">
<div><dt>93%</dt><dd>accuracy on clips it had studied</dd></div>
<div><dt>75%</dt><dd>accuracy on clips it had not</dd></div>
</dl>

An 18-point drop suggests the model had partly memorized its lessons. The other measure on our slide agrees. Loss, which counts how wrong and how sure a model is, was 0.20 in training and 0.85 in validation.

Some gap is normal. Nearly everything does better on the practice paper than in the exam. The size of it tells you how much of the first number to ignore.

## Is 75% good?

The people who made RAVDESS asked human listeners to name the emotion too. When they could only hear the voice, [the listeners matched the actor's intended emotion in speech 63% of the time](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0196391).

It is tempting to say we beat people. We did not show that. The model was trained on clips from this dataset, with their labels. The listeners were untrained and hearing the clips fresh. The fair reading is that the task is hard, and that the "right answer" is what an actor was asked to perform.

That last point limits everything else. We measured whether a model could recognize acted emotion in two scripted sentences. Nothing in the project shows it can tell what a person is feeling.

## The question our slides do not answer

Even the 75% needs a footnote. With 24 actors, there are two ways to hold clips back.

You can hold back random clips. Then the model has already heard every actor, and may be recognizing voices as well as emotions. Or you can hold back whole actors, so every voice in the test is new.

The two can give very different answers. One paper in our own reading list ran both on two other datasets. On one, the scores were almost equal. On the other, it reported 89.16% when speakers were shared between training and test, and 52.14% when they were not. [Zhao, Mao and Chen](https://doi.org/10.1016/j.bspc.2018.08.035) printed both, which is what makes the paper useful.

Our slides do not say which kind of split we used. If it was random clips, 75% is probably generous for a new voice.

The documentation for scikit-learn, a common machine learning library, gives the same warning. A flexible model can learn features that belong to a person, and then [fail on new people](https://scikit-learn.org/stable/modules/cross_validation.html). It offers a way to keep each person on one side of the line.

## If you are buying AI

You do not need to read code to use any of this. Ask four questions.

1. **Is that score from data the model had seen?** If the seller has to check, wait for the answer.
2. **What was kept apart?** New clips from the same people is an easy test. New people is a harder one. For a business, the version is new customers, new branches or next month.
3. **Who decided the right answers?** Ours were performed by actors. Yours may have been labeled by one tired person.
4. **How well do people do on the same task?** Without that, 75% is only a number.

Then ask for the score on a small sample of your own data. It will probably be lower than the one on the slide. It is the one you will live with.

I like that our slide had both numbers on it. It would have been easy to print one.



Another student project where the harder score was the honest one: [Detox](post.html?p=paper-detox).
