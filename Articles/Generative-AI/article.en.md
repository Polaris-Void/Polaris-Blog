---
title: "Generative AI: Machines That Make New Things"
subtitle: "Generative AI learns the shape of human-made text, images, sound, and video well enough to produce new examples of its own — fluent, surprising, and not always true."
slug: generative-ai
language: en
date: 2026-12-30
category: "Artificial Intelligence"
tags:
  - generative-ai
  - diffusion-models
  - gan
  - transformers
  - deepfakes
  - copyright
cover: images/cover-generative-ai.jpg
order: 10
reading_time_minutes: 10
---

# Generative AI: Machines That Make New Things

*Generative AI learns the shape of human-made text, images, sound, and video well enough to produce new examples of its own — fluent, surprising, and not always true.*

![Generative AI: Machines That Make New Things](images/cover-generative-ai.jpg)

*An AI-generated street scene in Spain, produced with a diffusion model. Stable Diffusion/Tullius Detritus, public domain, via Wikimedia Commons; cropped and resized.*

> A generative model does not retrieve the answer from a shelf. It samples something new from everything it has absorbed.

## What "generative" means

Most earlier machine learning was discriminative: given an input, assign a label or a number — this message is spam, that scan looks malignant, tomorrow will be 24 degrees. Generative models reverse the direction. Trained on large collections of text, images, audio, or video, they learn the statistical structure of that material: which words follow which, how light falls on stone, how a voice rises at the end of a question. Generation then means sampling from that learned structure to produce a new artefact that resembles the training material without simply copying one piece of it.

Three ingredients made the current wave possible. First, scale: datasets of billions of words and images, and computers large enough to train on them. Second, architectures — above all the Transformer, introduced in 2017 — that learn long-range relationships efficiently. Third, self-supervised training, in which the data labels itself: predict the next word, reconstruct the masked patch, remove the added noise. No human annotates billions of examples; the structure of the data itself becomes the teacher. The result is a general-purpose engine of plausible continuation, steerable by a prompt: a short instruction or example that conditions what gets sampled.

## Autoregressive models: one token at a time

Large language models generate text autoregressively, one token at a time. A token is a chunk of text, roughly a word-piece. Given everything written so far, the model computes a probability for every possible next token, samples one, appends it, and repeats. Inside, the Transformer architecture uses attention: each position weighs which earlier positions matter most for predicting what comes next, whether the relevant clue is the previous word or a name mentioned pages earlier. Training on vast text collections with this single objective — predict the next token — forces the model to absorb grammar, style, facts, reasoning patterns, and the shapes of arguments, jokes, code, and proofs.

The same recipe extends beyond prose. Code is text, so models write and debug programs. Music can be tokenised as notes or audio codes; images can be cut into patches and predicted patch by patch. Instruction tuning and feedback from human raters then shape the raw predictor into an assistant that answers questions, follows formats, and refuses some requests. The crucial limit is built into the objective: the model is trained to produce likely text, not verified text. Fluency is evidence of pattern mastery, not of truth.

![Diagram of the full Transformer architecture](images/detail-transformer-architecture.png)

*The Transformer architecture: stacked attention and feed-forward layers turn sequences into predictions. dvgodoy, CC BY 4.0, via Wikimedia Commons; resized.*

## Diffusion models: sculpting from noise

Most celebrated image generators use diffusion. Training begins with a real image and adds noise step by step until only static remains; the model learns to reverse each step, predicting how to remove a little noise at a time. Generation starts from pure random noise and applies that learned denoising repeatedly, gradually sculpting a coherent image. A text prompt guides the process: cross-attention lets the emerging picture align itself with the words, so "a stone lane in Spain at noon" steers colours, shapes, and light toward that description.

Diffusion models are prized for image quality and diversity, and the same idea now generates video by denoising across frames so motion stays consistent, and audio by denoising spectrograms or waveforms. The method is computationally hungry — dozens of denoising steps per image, though newer techniques cut this sharply — and it inherits the biases and gaps of its training images. Hands, text inside images, and exact counts of objects were early weaknesses; each generation of models repairs some flaws while revealing subtler ones. What diffusion never does is look anything up: the street in the cover image exists nowhere, assembled from statistical memory of many streets.

![Diagram of a denoising diffusion model](images/detail-diffusion-denoising.png)

*Denoising diffusion: a model learns to turn noise back into an image, one small step at a time. MrAlanKoh, CC BY-SA 4.0, via Wikimedia Commons; resized.*

## GANs, VAEs, and the older generation

Diffusion was not first. Generative adversarial networks, introduced in 2014, pit two networks against each other: a generator that fabricates samples and a discriminator that tries to tell real from fake. Each improves by defeating the other, and the contest pushed synthetic faces, voices, and scenes toward startling realism. GANs remain fast and sharp but can be unstable to train and prone to mode collapse, producing a narrow variety of outputs. Variational autoencoders take a quieter route, compressing data into a smooth latent space — a map of compressed representations — from which new samples can be drawn; they are stable and useful, though their images were often softer.

These families still matter. GAN-based methods drive face synthesis, image upscaling, and voice conversion; autoencoders sit inside many modern systems, including the latent space in which diffusion models work efficiently. The family tree is best read as variations on one theme: learn a compressed representation of a domain, then sample from it. Which variation wins depends on the medium, the budget, and whether speed, fidelity, diversity, or control matters most.

![Diagram of a variational autoencoder](images/detail-variational-autoencoder.png)

*A variational autoencoder, one of the deep generative families: an encoder compresses input into a latent space, and a decoder samples from it to generate new output. EugenioTL, CC BY-SA 4.0, via Wikimedia Commons; resized.*

## One engine, many media

Because the recipe is general, generative AI now spans nearly every medium. Text models draft, summarise, translate, and converse. Image models illustrate, edit, and restyle. Speech models clone voices from short samples and dub video into other languages while preserving the speaker's timbre. Music models compose in requested styles; video models turn a sentence into a moving scene with consistent characters; three-dimensional generators build objects and environments for games and design. Multimodal models join these together, reading an image and answering in text, or hearing a question and replying in speech.

The practical consequence is a collapse in the cost of producing plausible media. A small team can prototype a film, a textbook illustration set, or a software interface in an afternoon. Drafting becomes cheap; judgement becomes the scarce skill. The same collapse strains every system built on the assumption that media is expensive to fake — examinations, news photography, customer support, evidence, and the ordinary trust that a voice on the phone belongs to the person it sounds like.

## Fluent is not the same as true

Generative models hallucinate: they produce confident, well-formed output that is simply wrong — invented citations, nonexistent court cases, plausible but false biographies, code that calls functions that do not exist. This is not a bug that a patch removes; it follows from sampling likely continuations rather than consulting verified knowledge. Models also inherit the skews of their training data, reproduce stereotypes, and perform unevenly across languages and cultures, best where training material is richest. Their knowledge has a cutoff date, their reasoning can derail over long chains, and small changes in phrasing can flip an answer.

Mitigations help without abolishing the problem. Retrieval systems ground answers in searched documents and cite them. Tools let models calculate, run code, and query databases instead of guessing. Verification passes, human review, and honest uncertainty displays catch many errors. The safe rule for users is proportionate trust: treat generative output as a fast, tireless draft from a brilliant but unreliable collaborator — excellent for brainstorming, structure, and first versions, and in need of checking wherever facts, safety, money, or reputations are at stake.

## Copyright, ownership, and provenance

Generative AI is trained on human work, much of it copyrighted, and that fact has opened legal and ethical disputes that courts and legislatures are still resolving. Creators ask whether training on their books, images, and songs without permission or payment is fair use or infringement; whether outputs that closely imitate a living artist's style should be allowed; and who owns a generated work — the prompter, the model provider, or no one, since in several jurisdictions copyright requires a human author. Regulators are adding transparency duties: the European Union's AI Act, for example, requires labelling of certain synthetic content and disclosure around training data.

Provenance technology offers a partial answer. Content credentials such as the C2PA standard attach tamper-evident records of how a file was made and edited, so a photograph can carry its history with it. Watermarks can mark generated audio, images, and text, though determined attackers can often strip or evade them. None of this settles the underlying bargain between creators and model builders. That settlement — through licences, courts, and norms — will shape what the next generation of models is trained on, and whether the people whose work taught the machines share in the value.

## Deepfakes and using the tools well

The darkest use of generative media is the deepfake: synthetic audio or video that impersonates a real person. Voice clones have been used in fraud, imitating relatives and executives to authorise payments; fake videos target elections and reputations; non-consensual intimate imagery harms victims who never agreed to appear. Detection tools chase generators in an arms race neither side wins permanently, which is why defences increasingly combine technology with procedure: verifying unusual requests through a second channel, labelling synthetic media, criminalising impersonation, and teaching audiences to ask where a clip came from before sharing it.

Used openly, the same tools are genuinely creative. They let a student visualise a historical street, a musician sketch arrangements, a programmer explore designs, and a small publisher illustrate a book. The dividing line is rarely the tool; it is consent, honesty, and disclosure. Generative AI has made producing media nearly free and proving authenticity newly valuable. Societies that adapt — with provenance standards, clear law, and media literacy — can keep the creativity while blunting the deception. The machines have learned to make new things; deciding which things should be made, and how they must be labelled, remains a human job.

![Synthetic human face generated by a GAN](images/detail-gan-synthetic-face.jpg)

*A face that belongs to no one: generated by a GAN (StyleGAN2), the same family of methods behind deepfakes. StyleGAN2, public domain, via Wikimedia Commons; resized.*

**At a glance**

| Item | Detail |
|---|---|
| Core idea | Learn the statistical structure of media, then sample new examples from it |
| Autoregressive models | Predict one token at a time; the basis of large language models |
| Diffusion models | Learn to remove noise step by step; dominant for image and video generation |
| GANs | A generator and discriminator compete; sharp faces, risk of mode collapse |
| Media covered | Text, code, image, audio, music, video, 3D, and multimodal combinations |
| Key limit | Hallucination: fluent output that is confidently wrong |
| Open disputes | Training-data copyright, ownership of outputs, style imitation |
| Defences | Labelling, content credentials (C2PA), verification habits, law |

**Sources**

- [Vaswani et al., 2017 — Attention Is All You Need](https://arxiv.org/abs/1706.03762)
- [Goodfellow et al., 2014 — Generative Adversarial Nets](https://arxiv.org/abs/1406.2661)
- [Ho, Jain & Abbeel, 2020 — Denoising Diffusion Probabilistic Models](https://arxiv.org/abs/2006.11239)
- [Kingma & Welling, 2013 — Auto-Encoding Variational Bayes](https://arxiv.org/abs/1312.6114)
- [NIST — AI Risk Management Framework: Generative AI Profile](https://www.nist.gov/publications/artificial-intelligence-risk-management-framework-generative-artificial-intelligence-profile)
- [U.S. Copyright Office — Copyright and Artificial Intelligence](https://www.copyright.gov/ai/)
- [European Union — Regulation (EU) 2024/1689 (AI Act)](https://eur-lex.europa.eu/eli/reg/2024/1689/oj)
- [C2PA — Content Authenticity Initiative standard](https://c2pa.org/)
- [Wikimedia Commons — Stable Diffusion, In Spain](https://commons.wikimedia.org/wiki/File:Stable_Diffusion_-_In_Spain_-_1.png)
- [Wikimedia Commons — Transformer, full architecture](https://commons.wikimedia.org/wiki/File:Transformer,_full_architecture.png)
- [Wikimedia Commons — Example of Denoising Diffusion models](https://commons.wikimedia.org/wiki/File:Example_of_Denoising_Diffusion_models.png)
- [Wikimedia Commons — Types of deep generative models](https://commons.wikimedia.org/wiki/File:Types_of_deep_generative_models.png)
- [Wikimedia Commons — GAN Mensch StyleGAN2](https://commons.wikimedia.org/wiki/File:GAN_Mensch_StyleGAN2.png)
