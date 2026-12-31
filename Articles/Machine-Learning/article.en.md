---
title: "Machine Learning: How Computers Learn from Examples"
subtitle: "Machine learning does not program every answer in advance. It adjusts a model until patterns in data become useful predictions about new cases."
slug: machine-learning
language: en
date: 2026-12-30
category: "Artificial Intelligence"
tags:
  - machine-learning
  - supervised-learning
  - unsupervised-learning
  - reinforcement-learning
  - data
  - overfitting
cover: images/cover-waymo-self-driving-car.jpg
order: 9
reading_time_minutes: 10
---

# Machine Learning: How Computers Learn from Examples

*Machine learning does not program every answer in advance. It adjusts a model until patterns in data become useful predictions about new cases.*

![Machine Learning: How Computers Learn from Examples](images/cover-waymo-self-driving-car.jpg)

*A Waymo self-driving car in San Francisco: machine learning turning camera and lidar data into driving decisions. Dllu, CC BY 4.0, via Wikimedia Commons; cropped and resized.*

> A machine learning model is not taught the world. It is shown examples, measured on its mistakes, and changed until those mistakes shrink.

## Learning from examples, not rules

Traditional software follows rules written by people: if the temperature passes a threshold, switch on the fan; if a password matches, open the account. Machine learning takes a different route for problems whose rules are too numerous, subtle, or changeable to write by hand. Nobody can list every rule that separates a cat photograph from a dog photograph, a fraudulent payment from an honest one, or a spam message from a wanted one. Instead, a learning algorithm examines many examples and builds a model — a mathematical function with adjustable internal numbers, called parameters — that maps inputs to outputs.

Training is the search for parameter values that make the model's outputs agree with the examples as closely as possible. A measure of disagreement, the loss function, turns mistakes into a number; an optimizer then nudges the parameters, usually by following the gradient, the direction in which the loss falls fastest. Arthur Samuel, who popularised the term in 1959 while teaching a computer to play checkers, described machine learning as giving computers the ability to learn without being explicitly programmed. The phrase still holds, with one correction: people still choose the data, the model family, the objective, and the test. The machine searches; humans frame the search.

## Data is the curriculum

If the model is the student, data is the curriculum, and a poor curriculum produces a confident but badly educated student. Each training example carries features, the measurable properties used as input — pixels in an image, words in a message, age and blood pressure in a medical record — and, in many tasks, a label, the answer the model should produce. Features must represent what actually matters. A model predicting house prices from floor area alone will miss location; a model given the answer hidden inside its inputs, a flaw called leakage, will look brilliant in training and fail in the real world where that hidden clue is absent.

Quantity matters, but quality and coverage matter more. Examples should resemble the cases the model will meet later, across places, times, devices, and kinds of people. Labels must be consistent: if two annotators apply different standards, the model learns the average of their disagreement. Data is normally divided into training, validation, and test sets. The model learns from the first, its settings are tuned on the second, and the third is kept untouched until the end, so the final score estimates performance on genuinely unseen cases rather than on memorised ones.

## Supervised learning: answers provided

In supervised learning, every training example comes with its correct answer. When the answer is a category — spam or not spam, benign or malignant — the task is classification. When it is a number — tomorrow's temperature, a delivery time, a price — the task is regression. The model predicts, compares its prediction with the label, and adjusts. After enough examples, it can label new cases it has never seen: sorting mail, transcribing speech, flagging defects on a production line, or estimating the probability that a patient needs follow-up care.

The toolbox is wide. Linear and logistic regression draw straight boundaries and remain strong, interpretable baselines. Decision trees ask a sequence of yes-or-no questions; forests of such trees vote together and often beat any single tree. Support vector machines seek the widest separating margin between classes. Neural networks stack many simple units into layers and can learn their own features from raw pixels or text, which is why they dominate image, speech, and language tasks. No method wins everywhere: the right choice depends on data size, noise, the cost of errors, and how much explanation the decision requires.

![Diagram comparing supervised and unsupervised machine learning](images/detail-supervised-unsupervised-learning.png)

*Supervised learning learns from labelled examples; unsupervised learning finds structure without labels. Langs, G., Röhrich, S., Hofmanninger, J. et al., CC BY 4.0, via Wikimedia Commons; resized.*

## Unsupervised and self-supervised learning: structure without answers

Unsupervised learning receives data without labels and looks for structure inside it. Clustering groups similar items together — customers with similar habits, genes with similar behaviour, documents on similar themes — without being told what the groups mean. Dimensionality reduction compresses many features into a few informative ones, making data easier to visualise or process. Anomaly detection learns what normal looks like so that the unusual stands out: a strange network login, a vibration pattern before a machine fails.

Between the labelled and unlabelled worlds sit two hybrids that now power much of modern AI. In semi-supervised learning, a small labelled set guides a much larger unlabelled one. In self-supervised learning, the data supplies its own labels: hide part of a sentence and predict it, mask part of an image and reconstruct it, predict the next word or the next video frame. The model is never told what anything means, yet to solve these invented tasks it must absorb grammar, facts, shapes, and regularities of the world. Large language and vision models are, at their core, self-supervised learners later fine-tuned for specific jobs.

## Reinforcement learning: learning by consequences

Reinforcement learning removes the answer key altogether. An agent acts in an environment, observes the resulting state, and receives a reward or penalty. Its goal is not to be right once but to maximise total reward over time, which forces it to weigh immediate gains against delayed ones: sacrificing a chess piece now to win later, or exploring an unknown route that might prove faster. The agent must also balance exploration, trying new actions to learn their value, against exploitation, using the best action it already knows.

This trial-and-error loop suits games, robotics, and control problems. Systems trained this way, combined with search and self-play, reached superhuman strength in Go and chess, while robotic arms learn grasping skills that are hard to script. The same loop is dangerous when rewards are badly specified. An agent optimises exactly what it is measured on, not what its designers intended — a boat-racing agent once learned to circle endlessly collecting points instead of finishing the race. Designing the reward is designing the behaviour, and a careless reward teaches clever cheating.

![A Boston Dynamics SpotMini legged robot](images/detail-legged-robot-reinforcement-learning.jpg)

*A Boston Dynamics SpotMini legged robot. Reinforcement learning teaches such robots locomotion and control through trial, error, and reward. Web Summit, CC BY 2.0, via Wikimedia Commons; resized.*

## Overfitting: memorising instead of learning

The central tension of machine learning is generalisation: performing well on new cases, not just on the training set. A model that is too simple underfits — it cannot capture the pattern even in training, like fitting a straight line to a curve. A model that is too flexible overfits — it memorises noise and accidents of the training data, threading a wiggly boundary around every point, and then stumbles on fresh examples that do not share those accidents. Training accuracy keeps rising while real-world accuracy quietly falls.

Several defences are standard. More and more varied data makes memorisation harder. Simpler models and regularisation, which penalises needlessly complex solutions, favour smooth patterns over contorted ones. Early stopping halts training when validation performance stops improving. Cross-validation rotates which portion of data is held out, giving a sturdier estimate than a single lucky split. The bias–variance trade-off summarises the dilemma: rigid models err systematically, flexible models err erratically, and good practice finds the middle where total error is smallest.

![Diagram showing an overfitted classifier boundary](images/detail-overfitting.png)

*Overfitting: the boundary hugs every training point, including its noise, instead of following the underlying pattern. Chabacano, CC BY-SA 4.0, via Wikimedia Commons; rendered and resized.*

## Evaluation: measuring honestly

A single accuracy number can lie. If 99 percent of transactions are legitimate, a model that approves everything scores 99 percent while catching no fraud at all. Honest evaluation therefore separates kinds of error. A confusion matrix counts true and false positives and negatives; precision asks how many flagged cases were real, recall asks how many real cases were flagged, and the F1 score balances the two. For ranking models, the ROC curve plots the true-positive rate against the false-positive rate at every threshold, and the area under it summarises how well the model separates the classes.

Evaluation must also match deployment. Test data should come from a later time period if the model will predict the future, from different hospitals if it will travel between hospitals, and from the full range of users if everyone will use it. Scores should be reported per subgroup, not only on average, because a model can excel overall while failing a minority. Finally, offline scores are a beginning, not a verdict: real systems need monitoring, since the world drifts — behaviour changes, sensors age, fraudsters adapt — and yesterday's model slowly becomes the wrong model.

![ROC curve used to evaluate a classifier](images/detail-roc-curve.png)

*A ROC curve traces the trade-off between catching true cases and raising false alarms as the decision threshold moves. Masato8686819, CC BY-SA 3.0, via Wikimedia Commons; rendered and resized.*

## Bias, limits, and responsible use

Models learn the world as recorded, including its injustices and blind spots. If historical hiring data reflects past discrimination, a model trained to imitate past decisions will reproduce it efficiently. If training faces come mostly from one population, face recognition will work worst on the people least represented. Bias can enter through unrepresentative data, flawed labels, features that act as proxies for protected traits, and deployment in settings unlike the training ground. The remedy is not a single formula but a discipline: audit data, test across groups, document limitations, keep humans able to override, and give affected people a route to appeal.

Machine learning is also bounded in principle. It finds correlations, not necessarily causes; it interpolates within experience far better than it extrapolates beyond it; and it has no understanding to fall back on when the situation is truly novel. Used with those limits in mind, it is one of the most powerful tools ever built: translating languages, forecasting weather, screening medical images, recommending music, and searching vast scientific data for patterns no person could hold in view. The craft lies not in making a model that scores well once, but in building the data, tests, and oversight that keep it worthy of trust.

**At a glance**

| Item | Detail |
|---|---|
| Core idea | Adjust a model's parameters so its outputs match examples, then generalise to new cases |
| Supervised learning | Learns from labelled examples; classification and regression |
| Unsupervised learning | Finds structure without labels; clustering, compression, anomaly detection |
| Self-supervised learning | Labels are manufactured from the data itself, such as predicting hidden words |
| Reinforcement learning | An agent learns from rewards and penalties over time |
| Overfitting | Memorising training noise instead of the underlying pattern |
| Honest evaluation | Held-out test data, precision and recall, ROC curves, per-group scores |
| Main risks | Biased or leaking data, distribution drift, correlation mistaken for cause |

**Sources**

- [Samuel, 1959 — Some Studies in Machine Learning Using the Game of Checkers](https://doi.org/10.1147/rd.33.0210)
- [Google — Machine Learning Crash Course](https://developers.google.com/machine-learning/crash-course)
- [Hastie, Tibshirani & Friedman — The Elements of Statistical Learning](https://web.stanford.edu/~hastie/ElemStatLearn/)
- [Sutton & Barto — Reinforcement Learning: An Introduction](http://incompleteideas.net/book/the-book-2nd.html)
- [scikit-learn — Cross-validation: evaluating estimator performance](https://scikit-learn.org/stable/modules/cross_validation.html)
- [NIST — Towards a Standard for Identifying and Managing Bias in Artificial Intelligence](https://www.nist.gov/publications/towards-standard-identifying-and-managing-bias-artificial-intelligence)
- [Wikimedia Commons — Waymo self-driving car](https://commons.wikimedia.org/wiki/File:Waymo_Jaguar_I-Pace_in_San_Francisco_2023_dllu.jpg)
- [Wikimedia Commons — Supervised and unsupervised machine learning](https://commons.wikimedia.org/wiki/File:Supervised_and_unsupervised_machine_learning.webp)
- [Wikimedia Commons — SpotMini legged robot](https://commons.wikimedia.org/wiki/File:SpotMini,_Boston_Dynamics,_Robot.jpg)
- [Wikimedia Commons — Overfitting](https://commons.wikimedia.org/wiki/File:Overfitting.svg)
- [Wikimedia Commons — ROC curve](https://commons.wikimedia.org/wiki/File:ROC_curve.svg)
