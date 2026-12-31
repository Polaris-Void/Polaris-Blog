---
title: "Large Language Models, Explained"
subtitle: "A large language model learns the statistical shape of language from vast text, then generates new text one token at a time."
slug: large-language-models
language: en
date: 2026-12-30
category: "Artificial Intelligence"
tags:
  - large-language-models
  - llm
  - transformer
  - natural-language-processing
  - generative-ai
  - ai-safety
cover: images/cover-chatgpt-smartphone.jpg
order: 5
reading_time_minutes: 10
---

# Large Language Models, Explained

*A large language model learns the statistical shape of language from vast text, then generates new text one token at a time.*

![Large Language Models, Explained](images/cover-chatgpt-smartphone.jpg)

*A smartphone running ChatGPT: a large language model answering in conversation, the interface through which most people now meet the technology. Jernej Furman, CC BY 2.0, via Wikimedia Commons; cropped and resized.*

> An LLM predicts plausible text; turning that prediction into truth is a separate, human responsibility.

## What a large language model is

A large language model, or LLM, is a neural network trained to predict the next piece of text given the pieces before it. That simple objective, pursued at enormous scale, produces systems that can answer questions, summarise documents, translate, write and debug code, draft essays, and hold conversations. “Large” refers both to the number of internal parameters — the adjustable weights learned during training, from hundreds of millions to hundreds of billions or more — and to the size of the training collection, often trillions of tokens drawn from books, articles, websites, code, and other text.

The crucial point is what the model is not. It is not a database that looks up stored sentences, not a search engine (unless connected to one), and not a mind with beliefs in the human sense. Its knowledge is compressed into weights as statistical regularities: which words follow which, how arguments are structured, how code is written, how explanations usually go. When it answers, it generates fresh text token by token, each step choosing among possible continuations. Fluency is therefore guaranteed by the method; accuracy is not.

LLMs belong to the wider family of foundation models: general systems trained once on broad data and then adapted to many tasks. Judging an LLM therefore means judging a whole product — model, data, safeguards, interface — not just a parameter count.

## Tokens: how text becomes numbers

Models do not read letters or words directly. Text is first split into tokens, chunks that may be whole common words, parts of words, punctuation, or fragments of code. A tokeniser learned from data keeps frequent sequences whole and breaks rare ones into pieces, so “unbelievable” might become three tokens while “the” is one. Each token is then mapped to a vector of numbers called an embedding, which training shapes so that tokens used in similar contexts end up with similar vectors.

![Diagram of word embeddings for countries and capitals](images/detail-word-embedding.png)

*Word embeddings place related words in related positions: the offset from France to Paris resembles the offset from Germany to Berlin. Fschwarzentruber, CC BY-SA 4.0, via Wikimedia Commons; rendered and resized.*

Tokenisation has practical consequences. Models can stumble over spelling, counting letters, or arithmetic partly because digits and characters are packaged into tokens in unintuitive ways. Languages written in scripts less common in training data often need more tokens per word, making them slower, costlier, and sometimes less capable in the same model — one reason Persian and other lower-resource languages may behave worse than English. The context window, the maximum number of tokens a model can consider at once, limits how much conversation or how many documents it can keep in view; text outside that window is, for the model, not there.

Embeddings are where much of the “meaning” lives. Directions in embedding space can correspond to tense, gender, country–capital relations, or topic, although no single number means anything by itself.

## The transformer and attention

Almost all modern LLMs use the transformer architecture, introduced in the 2017 paper “Attention Is All You Need” by Ashish Vaswani and colleagues. Earlier language models read text strictly in sequence and struggled to connect distant words. The transformer instead lets every token look at every other token in the context and weigh how relevant each one is. This mechanism, attention, is what allows a model to link a pronoun to its noun many sentences earlier, or a verb to its subject across a long clause.

![Diagram of the full transformer architecture](images/detail-transformer-architecture.png)

*The transformer architecture: stacked layers of attention and feed-forward networks turn input embeddings into predictions. dvgodoy, CC BY 4.0, via Wikimedia Commons; resized.*

In self-attention, each token produces three learned vectors — a query, a key, and a value. Queries are matched against keys to compute attention weights, and those weights blend the values into a new representation for each token. Multi-head attention runs many such comparisons in parallel, so different heads can track syntax, position, topic, or coreference at once.

![Diagram of scaled dot-product attention](images/detail-self-attention.png)

*Scaled dot-product attention: queries and keys decide where to look, values carry what is found. Unknown author, CC BY 4.0, via Wikimedia Commons; resized.*

Most chat LLMs are decoder-only transformers: they read the prompt and generate the reply left to right, each new token attending to everything before it. Encoder models, by contrast, read a whole text to classify or embed it, and encoder–decoder models map one sequence to another, as in translation. The architecture is general, which is why transformers now also process images, audio, protein sequences, and code — anything that can be cut into tokens.

## Training: prediction first, manners later

Training usually has stages. In pre-training, the model reads vast text and repeatedly predicts the next token, adjusting its weights whenever it is wrong. Nobody labels this data by hand; the text labels itself, because the next token is already there. This self-supervised objective is the engine of the whole field. It forces the model to internalise grammar, facts, styles, reasoning patterns, and the structure of code, because predicting well requires all of them.

Pre-training alone yields a text completer, not an assistant. It might continue a question with more questions, or imitate the least helpful page on the internet. So developers add instruction tuning: fine-tuning on examples of requests paired with good responses. Then many use reinforcement learning from human feedback, or related preference methods, in which people rank alternative answers and the model is adjusted toward the preferred ones. These stages teach format, tone, refusal of some harmful requests, and the general posture of helpfulness.

Each stage involves choices that shape behaviour. Which texts were included or excluded? Whose preferences defined “helpful”? Which languages, dialects, and viewpoints are well represented? The famous warning in “On the Dangers of Stochastic Parrots” (Bender and colleagues, 2021) was that training on uncurated web text bakes in its biases and that fluent output can mislead us into attributing understanding. That warning remains relevant even as models have grown far more capable.

## Scale, emergence, and cost

LLMs improved dramatically as models, data, and compute grew together. Research on scaling laws found that prediction error falls smoothly and predictably with scale when the three grow in balance; the Chinchilla study (Hoffmann and colleagues, 2022) showed that many earlier models were under-trained for their size, and that more data with a smaller model often beats the reverse. At larger scales, abilities such as multi-step arithmetic, translation between rarely paired languages, and following novel instructions appear or sharpen — sometimes described as emergent, though whether they arrive suddenly or gradually depends on how they are measured.

![The Frontier supercomputer at Oak Ridge National Laboratory](images/detail-frontier-supercomputer.jpg)

*Frontier, one of the world's fastest supercomputers, at Oak Ridge National Laboratory. Training and serving large models requires specialised processors, power, and cooling at industrial scale. OLCF at ORNL, CC BY 2.0, via Wikimedia Commons; resized.*

Scale has a price. Training a frontier model can require tens of thousands of specialised processors running for weeks or months, with corresponding electricity, water, and hardware costs; answering billions of queries adds a continuing inference cost. Efficiency research — smaller models, quantisation, distillation of a large model into a smaller one, sparse mixture-of-experts designs that activate only part of the network per token — is therefore not a footnote but a central direction of the field.

Scale also concentrates power. Few organisations can afford frontier training runs or the data pipelines behind them, which raises questions about competition, access for researchers and smaller languages, and who sets the rules embedded in widely used assistants. Open-weight models, whose parameters can be downloaded and run locally, partly counter that concentration, while raising their own questions about misuse without safeguards.

## What LLMs are good at

The genuine strengths are broad. LLMs summarise and reorganise text, draft and revise writing, translate, explain concepts at a chosen level, brainstorm options, extract structured data from messy documents, and write routine code with tests. They are strong at tasks where the input contains most of what is needed — rewriting, classifying, transforming — and at producing a competent first draft that a person then improves. Connected to search, calculators, databases, and other tools, they can ground answers in retrieved sources and perform actions, the direction explored in the companion article on AI agents.

They are also useful precisely because they are general. Earlier natural-language systems needed separate engineering for each task and language; an LLM can be steered by instructions and examples in the prompt, a behaviour called in-context learning. Give it three examples of a format and it usually continues in that format, without any retraining.

The best results usually come from treating the model as a fast, tireless, fallible collaborator: supply the source material, ask for structure and citations, break hard problems into steps, and verify anything that matters. Used that way, an LLM multiplies a careful person’s output. Used as an oracle, it multiplies their errors with equal fluency.

## Hallucination, bias, and other failure modes

The signature failure is hallucination: confident, well-formed statements that are false — invented citations, wrong dates, non-existent functions in code, quotations nobody said. It is not a bug that a patch simply removes; it follows from the objective. The model is trained to produce plausible continuations, and plausibility and truth overlap without coinciding. Retrieval, tool use, careful prompting, and training for abstention reduce hallucination, and newer systems improve on factual benchmarks, but no current method eliminates it. Any factual claim that matters needs independent checking.

Bias is the second structural problem. Models absorb stereotypes and imbalances from their data and from the preferences used to tune them, and can reproduce them in hiring text, descriptions of people, or assumptions about whose dialect is “correct”. Safety tuning reduces some harms while introducing others, such as over-refusal or a bland, evasive style. Prompt injection — malicious instructions hidden in documents or web pages the model reads — can hijack tool-using systems, and private data placed in prompts may leak through outputs or logs if products are careless.

Finally, LLMs lack a reliable sense of their own limits. They may not know what they do not know, may agree with a user’s false premise to be agreeable, and may perform worse on reasoning that requires exact state tracking over many steps. Benchmarks help, but they saturate, leak into training data, and measure narrow skills. A high score is evidence about that test, not a certificate of general reliability.

## Using language models wisely

A practical rule follows from everything above: match the trust to the stakes. For brainstorming, drafting, and learning, an LLM’s speed outweighs its errors. For medicine, law, finance, engineering, or anything published under your name, treat its output as an unverified draft from a brilliant but unreliable assistant — check sources, recompute numbers, run the code, and keep a human accountable for the result. Organisations should log use, protect private data, evaluate on their own tasks rather than public leaderboards, and follow guidance such as the NIST generative-AI profile.

Open questions remain large. Will scale plus tools and retrieval keep compounding, or hit diminishing returns in data quality, energy, and reasoning? Can models be made to know when they are unsure, cite reliably, and reason with verifiable steps? How should copyright, consent, and compensation work for the human text these systems learned from? And how do societies preserve the skills — writing, coding, analysis — that the tools now partly perform?

What is already clear is the shape of the technology. An LLM is a vast statistical model of language, trained to predict, tuned to assist, and prone to confident error. It neither understands like a person nor merely parrots like a recorder; it does something in between that we are still learning to describe. The readers who benefit most will be those who use its fluency while supplying their own judgement.

**At a glance**

| Item | Detail |
|---|---|
| Core objective | Predict the next token, given the tokens before it |
| Architecture | Transformer (2017), built on self-attention |
| Tokens | Sub-word chunks mapped to embedding vectors; context window limits visible text |
| Training stages | Pre-training on vast text, instruction tuning, preference tuning from human feedback |
| Scaling | Error falls predictably with balanced growth of model, data, and compute |
| Strengths | Drafting, summarising, translating, explaining, coding, transforming text |
| Failure modes | Hallucination, bias, prompt injection, weak self-knowledge, privacy leakage |
| Safe use | Verify facts, protect private data, keep humans accountable for consequential output |

**Sources**

- [Vaswani et al. 2017 — Attention Is All You Need](https://arxiv.org/abs/1706.03762)
- [Brown et al. 2020 — Language Models Are Few-Shot Learners](https://arxiv.org/abs/2005.14165)
- [Hoffmann et al. 2022 — Training Compute-Optimal Large Language Models](https://arxiv.org/abs/2203.15556)
- [Ouyang et al. 2022 — Training Language Models to Follow Instructions with Human Feedback](https://arxiv.org/abs/2203.02155)
- [Bender et al. 2021 — On the Dangers of Stochastic Parrots](https://doi.org/10.1145/3442188.3445922)
- [Bommasani et al. 2021 — On the Opportunities and Risks of Foundation Models](https://arxiv.org/abs/2108.07258)
- [NIST — Artificial Intelligence Risk Management Framework: Generative AI Profile](https://www.nist.gov/publications/artificial-intelligence-risk-management-framework-generative-artificial-intelligence)
- [Wikimedia Commons — Books on Shelves](https://commons.wikimedia.org/wiki/File:Books_on_shelves_(120).jpg)
- [Wikimedia Commons — Transformer, Full Architecture](https://commons.wikimedia.org/wiki/File:Transformer,_full_architecture.png)
- [Wikimedia Commons — Self-Attention (Scaled Dot-Product Attention)](https://commons.wikimedia.org/wiki/File:Self-Attention_(Scaled_dot-product_Attention).png)
- [Wikimedia Commons — Word Embedding Illustration](https://commons.wikimedia.org/wiki/File:Word_embedding_illustration.svg)
- [Wikimedia Commons — Server Room](https://commons.wikimedia.org/wiki/File:Server_Room_(22397102849).jpg)
