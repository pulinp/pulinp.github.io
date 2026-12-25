---
title: Two kinds of fraud, two different models
dek: A published paper on spotting fraud in online payments and in card transactions, and why one method did not fit both.
category: Published Paper · Machine Learning · Fraud
date: ICCCNT 2021, IEEE
original_href: https://ieeexplore.ieee.org/abstract/document/9580102
original_label: Read the paper on IEEE Xplore
---

A fake transfer and a stolen card number are both fraud. They leave different traces. A system trained to see one may walk past the other.

"A Fraud Detection System Using Machine Learning" was published at the 12th ICCCNT conference in July 2021. The authors are Dr. Dhananjay Kalbande, me, Anisha Gharat and Tania Rajabally. The paper treats the two kinds of fraud as separate problems, with separate data, preparation and models.

## Online payments

The payments data is simulated. It comes from a public set called PaySim, so nothing here says how the model would do at a bank.

Fraud is rare in it: about 0.3% of the transactions in the paper's detailed results.

### The red flag

One pattern stood out. In about half of the fraudulent transactions, the recipient's balance was zero before and after money supposedly arrived. That was true of only 0.06% of genuine ones.

The same pattern on the sender's side meant the opposite. It was common in genuine transactions and rare in fraud. So the useful question is where the money was meant to land.

### The result

The paper compared XGBoost with a single decision tree.

| Model | Accuracy | AUPRC |
|---|---|---|
| XGBoost | 99.99% | 0.9967 |
| Decision tree | 99.96% | 0.7450 |

On accuracy the two look alike. AUPRC, which measures how well a model finds the rare class without raising false alarms, pulls them apart. A perfect score is 1.

In the detailed results, 92% of the payments that XGBoost flagged were fraud, and it caught 99.7% of the fraud there was. Our slides also show a dashboard, built in IBM Watson, that put the results where someone who does not read code could follow them.

## Card transactions

The card data needed other tools. It is just as lopsided, so the training set was balanced with SMOTE, a method that creates extra examples of the rare class. Several models were then tuned and compared. LightGBM came out ahead, at 97.41% accuracy.

That number cannot be set beside the 99.99%. The data, the preparation and the balance between classes are all different.

## Why keep them apart

One model for everything is easier to explain and easier to run. But the clue in the payments data, an account that stays empty, says nothing about a stolen card. The goal was shared. The evidence was not.

The same year we worked on a harder judgment, toxic comments: [Detox](post.html?p=paper-detox). Our slides for this paper are [here](https://docs.google.com/presentation/d/1Clgv-yKCBgQ2GsWi4rtnBdxpe1OBtnv-6hQ8o-kvoY8/edit?usp=sharing).
