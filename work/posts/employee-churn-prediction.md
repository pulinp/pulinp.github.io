---
title: Who will quit? The best model depends on whose data you use
dek: Three studies of employee turnover, two different winners, and the habit they share.
category: Presentations · Data Mining
date: Coursework
hero: ../assets/images/project-22.png
original_href: https://docs.google.com/presentation/d/1IvHJk7wFkoqmutZx35xWFRTGXfDNU23-_0yyTBqcKFE/edit?usp=sharing
original_label: View the original presentation
---

A model that misses the person who is about to leave has missed the point. In one of these studies, a model did that for about one leaver in six.

For a data mining course I compared three studies that predict which employees will quit. A support vector machine won the first. Random forest won the other two. The data changed, and the winner changed with it.

## Study 1: SVM wins on IBM's HR dataset

The first study runs Decision Tree, Naïve Bayes, Logistic Regression, SVM, KNN, and Random Forest against IBM's HR Employee Attrition dataset: 1,470 records, originally 34 features, trimmed down to 30 after dropping ones like employee ID that carry no predictive signal. After comparing accuracy, precision, recall, and F-measure, SVM comes out ahead. The paper then applies Recursive Feature Elimination (RFE), repeatedly fitting the model and dropping the weakest feature until 14 remain, and finds that the trimmed feature set *improves* accuracy and precision for almost every method tested, with SVM still on top. That's a useful result on its own: fewer, better-chosen features beat more, noisier ones.

<figure class="post-fig">
<canvas class="cover" data-cover="employee-churn-prediction-2" width="640" height="400" role="img" aria-label="Thirty signals reduced to fourteen as the prediction improves"></canvas>
<figcaption>Thirty signals cut to the best fourteen, and the prediction improves.</figcaption>
</figure>

## Study 2: Random Forest wins on Kaggle's HR analytics data

The second study, working from Kaggle's HR Analytics dataset (15,000 records: satisfaction rate, average monthly hours, salary band, department, and similar features), runs a similar comparison: linear SVM, Decision Tree, Random Forest, KNN, and Naïve Bayes, and this time Random Forest comes out clearly ahead, with linear SVM performing worst. Different dataset, different algorithm wins, which is the first hint that "best algorithm for churn prediction" isn't really a fixed answer.

## Study 3: Random Forest wins again, on real telecom HR data

The third study uses an Indonesian telecommunications company's personnel records, 16,649 employee records over a 2015–2017 window, reduced to 12 relevant attributes after preprocessing. Comparing Naïve Bayes, Decision Tree, and Random Forest with a 70/30 train/test split, Random Forest again wins, with 97.5% accuracy, ahead of Naïve Bayes at 96.6% and Decision Tree at 88.7%. The confusion-matrix breakdown is worth noting too: Decision Tree was the weakest specifically because of a high false-negative rate (16.9%), meaning it was the worst of the three at catching employees who were about to leave, which is precisely the case a retention program can't afford to miss.

## What the three share

Putting the three side by side, the "winning" algorithm isn't consistent. SVM won one study and Random Forest won the other two. That alone tells you the answer depends more on the dataset's structure and size than on any one algorithm being intrinsically superior. What *is* consistent is the workflow: clean and preprocess the data, compare multiple classifiers on the same accuracy/precision/recall/F-measure criteria rather than picking one method on faith, and treat feature selection as part of the modeling process rather than an afterthought. The real value across all three papers is a reusable comparison method that an organization could point at its own HR data and trust, rather than a single "best" model asserted in the abstract and never checked against a second dataset.

A sharper version of the same question: [The best score came from the easiest thing to fake](post.html?p=fake-news-twitter)
