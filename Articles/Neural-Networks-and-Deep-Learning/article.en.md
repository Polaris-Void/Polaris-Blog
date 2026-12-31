---
title: "Neural Networks and Deep Learning, Explained"
subtitle: "A neural network is not a miniature brain; it is a layered mathematical function whose millions of adjustable numbers are tuned, example by example, until patterns emerge."
slug: neural-networks-and-deep-learning
language: en
date: 2026-12-30
category: "Artificial Intelligence"
tags:
  - neural-networks
  - deep-learning
  - backpropagation
  - convolutional-networks
  - transformers
  - machine-learning
cover: images/cover-nvidia-h100-gpus.jpg
order: 8
reading_time_minutes: 10
---

# Neural Networks and Deep Learning, Explained

*A neural network is not a miniature brain; it is a layered mathematical function whose millions of adjustable numbers are tuned, example by example, until patterns emerge.*

![Neural Networks and Deep Learning, Explained](images/cover-nvidia-h100-gpus.jpg)

*NVIDIA H100 graphics processors, the specialised hardware on which deep networks are trained at scale. 极客湾Geekerwan, CC BY 3.0, via Wikimedia Commons; cropped and resized.*

> Deep learning works not because a single unit is clever, but because many simple units, arranged in layers and trained together, can build surprisingly rich representations.

## From a brain metaphor to a mathematical unit

Neural networks borrow their name and a loose inspiration from biology, but the resemblance should not be pushed far. A biological neuron is a living cell with complex chemistry; an artificial neuron is a small arithmetic operation. It receives numbers from other units, multiplies each by a weight that expresses how much that input matters, adds the results together with a bias term, and passes the sum through an activation function that decides how strongly the unit responds. That is all. Everything a network knows is stored in its weights.

The idea has a long pedigree. In 1943 Warren McCulloch and Walter Pitts modelled a neuron as a logical switch. Frank Rosenblatt’s perceptron of 1957 added learning: when the unit answered wrongly, its weights were nudged in the direction that would have made the answer less wrong. A single perceptron can only draw a straight boundary between categories, which is why it cannot solve problems such as exclusive-or, where the classes are not separable by a line. The remedy is to combine many units so that later units can work on features computed by earlier ones.

Activation functions are what make that combination powerful. If every unit merely added and multiplied, a stack of layers would collapse mathematically into a single layer, no matter how deep. A nonlinear activation — historically a sigmoid or hyperbolic tangent, today most often the rectified linear unit, ReLU, which passes positive values and zeroes negative ones — bends the computation at each layer. With enough units and layers, such networks can approximate a very wide range of functions. The practical question is never whether a big enough network could represent the answer, but whether training can find the right weights from finite data.

![Diagram of a perceptron unit](images/detail-perceptron-diagram.png)

*A perceptron: inputs are weighted, summed, and passed through an activation function f to produce the output. Mat the w, CC BY-SA 3.0, via Wikimedia Commons; rendered from SVG on a white background and resized.*

## Layers, depth, and representation

A typical network is organised in layers. The input layer receives the data as numbers: pixel intensities for an image, token identifiers for text, measurements for a sensor. Hidden layers transform those numbers step by step, and the output layer produces the answer — a probability for each category, a predicted value, or the next token of a sentence. “Deep” learning simply means many hidden layers. Depth matters because each layer can build on the previous one’s abstractions: edges become textures, textures become parts of objects, parts become objects.

This layered construction is called representation learning, and it is the central break from older machine learning. In a traditional pipeline, engineers designed features by hand — measuring edges, word counts, or hand-crafted statistics — and a comparatively simple model classified them. A deep network learns its own features from raw data. Given enough labelled photographs, early layers tend to detect edges and colour contrasts without being told to, because those are useful for everything downstream. The representation is not programmed; it is discovered under pressure from the task.

Architecture is the art of deciding how units connect. A fully connected layer lets every unit see every input, which is flexible but wasteful for structured data such as images or sequences. Convolutional, recurrent, and transformer architectures, discussed below, build in assumptions about structure — locality, order, and relevance — so the network does not have to learn everything from scratch. Choosing an architecture is choosing which patterns are easy for the network to express and which are hard.

## How a network learns

Training is an exercise in blame assignment. The network makes a prediction, a loss function scores how wrong it is — cross-entropy for classification, squared error for regression — and then every weight in the network is adjusted slightly in the direction that would have reduced that error. The adjustment rule is gradient descent: imagine the loss as a landscape over all possible weight settings, and take small steps downhill. The learning rate controls step size; too large and training bounces around, too small and it crawls.

Computing which direction is downhill for millions of weights is the job of backpropagation. Using the chain rule of calculus, the error signal is propagated backward layer by layer, so each weight learns how much it contributed to the mistake. Popularised in 1986 by Rumelhart, Hinton, and Williams, backpropagation is efficient because it reuses intermediate results; without it, training deep networks would be hopelessly slow. Modern frameworks automate the calculus, but the principle is unchanged.

Training proceeds in epochs, passes over the dataset, usually in small batches whose gradients are averaged. Optimisers such as Adam adapt the step size per weight. The danger throughout is overfitting: a network with enough capacity can memorise its training examples, including their noise, and then fail on new data. The defences are more data, data augmentation, dropout, weight decay, early stopping, and honest evaluation on a held-out test set the network never trained on. Generalisation — performing well on unseen examples — is the only score that matters, and it is why the cover image is instructive: digits that look alike cluster together, and a good network carves its boundaries through the empty space between clusters, not around individual points.

## Data, compute, and scale

Deep learning’s modern success rests on three legs: architectures and training methods, large datasets, and parallel computation. Graphics processing units, designed to shade millions of pixels at once, are superb at the matrix multiplications networks perform. Datasets such as ImageNet, with over a million labelled images, and the text of the public web gave networks enough examples to learn general features instead of memorising. Remove any leg and the stool falls: the same ideas in the 1990s, starved of data and compute, produced modest results.

Scale has proved to be a remarkably reliable lever. For language models, researchers found smooth scaling laws: loss falls predictably as parameters, data, and compute increase together. Bigger models trained on more data tend to be better, and some abilities appear only past certain sizes. But scale is not magic, and it is not free. Training frontier models costs large amounts of money and energy, concentrates capability in few organisations, and yields diminishing returns per unit of compute. There is also a data limit: high-quality text and labelled examples are finite, and training on a model’s own output can degrade quality.

It is equally important that scale does not fix every weakness. A larger network trained the same way can still be confidently wrong, biased by its data, and fragile to inputs unlike its training set. The history of the field suggests treating scale as one ingredient among several — alongside better data, better objectives, retrieval, tools, and evaluation — rather than as a guarantee that intelligence arrives automatically with size.

## Convolutional networks: learning to see

Images have structure that a fully connected network ignores: neighbouring pixels are related, and a cat’s ear is a cat’s ear wherever it appears in the frame. Convolutional neural networks, or CNNs, exploit both facts. A convolutional layer slides small learned filters across the image; each filter responds to a local pattern such as an edge at a particular angle, and because the same filter is applied everywhere, the network shares weights and needs far less data to learn position-independent features. Pooling layers then shrink the representation, keeping the strongest responses and building tolerance to small shifts.

The lineage runs from Kunihiko Fukushima’s neocognitron in 1980 and Yann LeCun’s LeNet, which read handwritten digits and cheques in the 1990s, to AlexNet’s 2012 ImageNet victory and the very deep residual networks that followed. Residual connections — shortcuts that let a layer add a correction to its input instead of replacing it — made networks with hundreds of layers trainable, easing the vanishing-gradient problem that had blocked depth. CNNs transformed image classification, object detection, medical imaging, and face recognition, with all the benefits and surveillance concerns that followed.

CNNs also illustrate a general principle: built-in assumptions, called inductive biases, are a form of knowledge. Translation invariance is true of images, so baking it into the architecture helps. Where the assumption fails — where absolute position matters, for instance — the same bias can hurt. Good architecture design is matching the bias to the structure of the problem.

![Diagram of a typical convolutional neural network](images/detail-typical-cnn.png)

*A typical convolutional network: convolutions and subsampling (pooling) shrink the image into feature maps before fully connected layers classify it. Aphex34, CC BY-SA 4.0, via Wikimedia Commons.*

## Recurrent networks: memory for sequences

Language, speech, and time series arrive in order, and meaning depends on what came before. Recurrent neural networks, or RNNs, handle sequences by carrying a hidden state forward: at each step the network reads one element, updates its state, and produces an output, so the state acts as a summary of the past. Unrolled over time, an RNN is a deep network with shared weights, trained by backpropagation through time.

Plain RNNs struggle with long-range dependencies because gradients shrink or explode as they travel through many steps — the vanishing and exploding gradient problems. Long short-term memory networks, introduced by Sepp Hochreiter and Jürgen Schmidhuber in 1997, added gated memory cells that can preserve information over long spans and forget it when irrelevant. Gated recurrent units later offered a simpler variant. For years, LSTM-based systems were the backbone of speech recognition, machine translation, and handwriting recognition.

Their weakness is sequential computation: step two hundred cannot be processed before step one hundred and ninety-nine, which wastes modern parallel hardware and limits context length in practice. That bottleneck motivated attention mechanisms, first as an addition to recurrent translation models, letting the decoder look back at all input positions and weight them by relevance. Once attention worked, researchers asked whether recurrence was needed at all.

![An unfolded recurrent neural network](images/detail-rnn-unfold.png)

*A recurrent network unfolded over time: the same unit, with the same weights, consumes inputs xₜ₋₁, xₜ, xₜ₊₁ and carries its hidden state h forward. fdeloche, CC BY-SA 4.0, via Wikimedia Commons; rendered from SVG.*

## Transformers: attention is the architecture

The transformer, introduced in 2017, discarded recurrence and convolution for sequence modelling and kept only attention. In self-attention, every element of a sequence computes how relevant every other element is to it, using learned query, key, and value vectors, and then mixes information accordingly. Multiple attention heads do this in parallel, each free to specialise — one tracking syntax, another coreference, another position. Because all positions are processed simultaneously, transformers train efficiently on parallel hardware and scale to very long contexts and enormous datasets.

Two training styles dominate. Encoder models read a whole input and build representations, suiting classification and search. Decoder models generate one token at a time, each conditioned on the tokens before it; trained to predict the next token in vast text corpora, they become large language models. The training objective sounds trivial — guess the next word — but doing it well across science, code, dialogue, and mathematics forces the network to internalise a great deal of structure about the world as described in text. Fine-tuning and human feedback then steer that raw predictive ability toward following instructions.

Transformers have since spread far beyond language: vision transformers treat image patches as tokens, and similar architectures process audio, protein sequences, and multimodal mixtures of text and images. The lesson generalises the CNN story in reverse. CNNs won by building in strong assumptions; transformers win partly by assuming less and letting data and scale discover the structure — provided one can afford the data and scale.

![Diagram of the transformer architecture](images/detail-transformer-architecture.png)

*The transformer architecture: stacked blocks of multi-headed attention and feed-forward networks, with normalisation and residual connections; encoder on the left, decoder on the right. dvgodoy, CC BY 4.0, via Wikimedia Commons.*

## Limits, risks, and what comes next

Neural networks are powerful pattern learners, and their limits follow from that description. They interpolate within the distribution they were trained on and can fail abruptly outside it: a classifier fooled by imperceptible adversarial noise, a language model inventing a citation with perfect formatting. Fluency is not truth, confidence is not accuracy, and a network’s output is a statistical continuation, not a report from an inner witness. Systems that matter need grounding — retrieval from trusted sources, tools that compute and check, and evaluation on the actual task, not on convenient proxies.

Other limits are social as much as technical. Training data encodes human biases, and models reproduce them at scale. Large training runs consume significant energy and water, and the data they learn from raises unresolved questions of consent and copyright. Interpretability remains partial: researchers can probe internal activations and identify circuits for specific behaviours, but no one can read a large network the way one reads a program. When such systems advise on medicine, law, or hiring, that opacity is a governance problem, not merely a scientific one.

None of this makes deep learning a dead end; it makes it a technology to be engineered and supervised rather than worshipped or dismissed. Current research pushes on many fronts at once: more efficient architectures, training with less and better data, combining networks with retrieval, memory, symbolic reasoning, and planning, and measuring capabilities and failures more honestly. The perceptron of 1957 and the transformer of 2017 are the same idea at different scales — simple units, layered, adjusted by error. Understanding that continuity is the best antidote to both hype and despair: these systems are neither magic nor mere toys, but trainable functions whose strengths and failure modes can be studied, tested, and, with care, put to good use.

**At a glance**

| Item | Detail |
|---|---|
| Artificial neuron | Weighted sum of inputs plus bias, passed through a nonlinear activation |
| Weights | The adjustable numbers in which a network’s knowledge is stored |
| Depth | Many hidden layers, each building representations on the previous one |
| Loss function | A score of how wrong the prediction is; training minimises it |
| Backpropagation | Chain-rule method that assigns each weight its share of the error |
| Gradient descent | Small downhill steps on the loss landscape, sized by the learning rate |
| Overfitting | Memorising training data and failing on new examples |
| CNN | Shared local filters; built for images and spatial structure |
| RNN / LSTM | Hidden state carried through a sequence; gated memory for long spans |
| Transformer | Self-attention over all positions in parallel; basis of large language models |
| Key limits | Confident falsehoods, bias, fragility outside the training distribution, opacity, energy cost |

**Sources**

- [LeCun, Bengio & Hinton 2015 — Deep learning](https://doi.org/10.1038/nature14539)
- [Rumelhart, Hinton & Williams 1986 — Learning representations by back-propagating errors](https://doi.org/10.1038/323533a0)
- [Goodfellow, Bengio & Courville — Deep Learning (free online book)](https://www.deeplearningbook.org/)
- [Nielsen — Neural Networks and Deep Learning (free online book)](http://neuralnetworksanddeeplearning.com/)
- [Krizhevsky, Sutskever & Hinton 2012 — ImageNet Classification with Deep Convolutional Neural Networks](https://papers.nips.cc/paper/4824-imagenet-classification-with-deep-convolutional-neural-networks)
- [He et al. 2015 — Deep Residual Learning for Image Recognition](https://arxiv.org/abs/1512.03385)
- [Hochreiter & Schmidhuber 1997 — Long Short-Term Memory](https://doi.org/10.1162/neco.1997.9.8.1735)
- [Vaswani et al. 2017 — Attention Is All You Need](https://arxiv.org/abs/1706.03762)
- [Kaplan et al. 2020 — Scaling Laws for Neural Language Models](https://arxiv.org/abs/2001.08361)
- [LeCun et al. — The MNIST database of handwritten digits](https://yann.lecun.com/exdb/mnist/)
- [Wikimedia Commons — NVIDIA H100 GPUs](https://commons.wikimedia.org/wiki/File:NVIDIA_H100_(%E6%9E%81%E5%AE%A2%E6%B9%BEGeekerwan)_011.png)
- [Wikimedia Commons — Perceptron unit](https://commons.wikimedia.org/wiki/File:Perceptron-unit.svg)
- [Wikimedia Commons — Typical CNN](https://commons.wikimedia.org/wiki/File:Typical_cnn.png)
- [Wikimedia Commons — Recurrent neural network unfold](https://commons.wikimedia.org/wiki/File:Recurrent_neural_network_unfold.svg)
- [Wikimedia Commons — Transformer, full architecture](https://commons.wikimedia.org/wiki/File:Transformer,_full_architecture.png)
