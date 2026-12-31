---
title: "A History of Artificial Intelligence: From Turing to Transformers"
subtitle: "Artificial intelligence did not arrive in a single breakthrough; it advanced through bold ideas, public failures, quiet rebuilding, and sudden leaps when data and computing caught up."
slug: history-of-artificial-intelligence
language: en
date: 2026-12-30
category: "Artificial Intelligence"
tags:
  - artificial-intelligence
  - history
  - alan-turing
  - dartmouth
  - perceptron
  - deep-learning
  - transformers
cover: images/cover-eniac-programmers.jpg
order: 7
reading_time_minutes: 10
---

# A History of Artificial Intelligence: From Turing to Transformers

*Artificial intelligence did not arrive in a single breakthrough; it advanced through bold ideas, public failures, quiet rebuilding, and sudden leaps when data and computing caught up.*

![A History of Artificial Intelligence: From Turing to Transformers](images/cover-eniac-programmers.jpg)

*Glen Beck (background) and Betty Snyder program ENIAC at the Ballistic Research Laboratory, in the era when electronic computing made machine intelligence a practical question. Unknown author, public domain, via Wikimedia Commons.*

> The history of AI is not a straight line from primitive machines to clever ones; it is a repeating cycle of promise, disappointment, and reinvention.

## Before the name existed

People imagined artificial minds long before they could build electronic computers. Ancient myths told of animated statues and mechanical servants, and early modern philosophers asked whether reasoning itself might be a kind of calculation. Those stories matter, but modern artificial intelligence begins when three ingredients meet: formal logic, programmable computers, and a precise question about what a machine could in principle do.

Alan Turing supplied much of that foundation. In 1936 he described an abstract machine — now called a Turing machine — that could carry out any well-defined procedure by reading and writing symbols according to rules. The idea helped define computation itself. After the Second World War, in his 1950 paper “Computing Machinery and Intelligence”, Turing replaced the vague question “Can machines think?” with an operational test: if a machine’s written conversation could not reliably be distinguished from a human’s, on what grounds would we deny it intelligence? The imitation game, later called the Turing test, is still debated, because fluent imitation is not the same as understanding. Yet it shifted the discussion from philosophy alone toward behaviour that could be observed and measured.

A second seed was planted in 1943, when Warren McCulloch and Walter Pitts modelled a simplified neuron as a logical unit that switches on when its inputs pass a threshold. Their paper linked neuroscience, logic, and computation, and foreshadowed neural networks. Meanwhile machines such as ENIAC, completed in 1945, showed that electronic computers could perform calculations at a scale no human team could match. The question was no longer only whether machines could calculate quickly. It was whether calculation, organised in the right way, could amount to perception, language, planning, and learning.

![Alan Turing in 1936](images/detail-alan-turing-1936.jpg)

*Alan Turing at Princeton in 1936, the year of his paper defining the abstract machine that still bears his name. Unknown photographer, public domain, via Wikimedia Commons.*

## Dartmouth, 1956: a field is named

The name “artificial intelligence” was chosen for a workshop proposed in 1955 by John McCarthy, Marvin Minsky, Nathaniel Rochester, and Claude Shannon. Held at Dartmouth College in the summer of 1956, the workshop gathered a small group who believed that “every aspect of learning or any other feature of intelligence can in principle be so precisely described that a machine can be made to simulate it.” That sentence captures both the ambition and the overconfidence of the founding moment. The participants did not solve intelligence that summer, but they named a field and set its agenda.

Early results seemed to justify excitement. Allen Newell and Herbert Simon’s Logic Theorist proved theorems from *Principia Mathematica*, and their General Problem Solver tried to solve problems by searching through possible steps. McCarthy created Lisp in 1958, a programming language that became central to AI research for decades. Programs played checkers and chess, proved theorems, and manipulated symbols according to rules. To researchers watching a machine do something that had seemed to require thought, it was tempting to assume that the rest — vision, common sense, conversation — would follow soon.

A different path appeared alongside symbolic reasoning. In 1957 Frank Rosenblatt introduced the perceptron, a learning machine inspired by neurons. Its hardware implementation, the Mark I Perceptron, built around 1960, used photocells and adjustable connections to recognise simple patterns. Instead of being programmed with explicit rules for every case, it changed its connection strengths from examples. That contrast — rules written by people versus patterns learned from data — would run through the whole history of AI, with each side taking turns in the ascendancy.

![First page of the Dartmouth workshop proposal, 1955](images/detail-dartmouth-proposal-1955.jpg)

*First page of the 1955 proposal for the Dartmouth Summer Research Project on Artificial Intelligence, which gave the field its name. John McCarthy et al., public domain, via Wikimedia Commons; rendered from PDF and cropped.*

## Symbolic AI meets the real world

Through the 1960s, much of AI pursued what is now called symbolic AI: represent knowledge as symbols and rules, then search or reason over them. The approach produced genuine achievements. ELIZA, Joseph Weizenbaum’s 1966 program, imitated a psychotherapist by matching patterns in typed sentences and turning them back as questions. Many users attributed understanding to it, an early warning that people readily project minds onto fluent interfaces. Shakey the Robot, developed at SRI International between 1966 and 1972, combined a camera, sensors, planning software, and a mobile base; it could reason about blocks in a simplified room and carry out multi-step plans. It was a landmark in robotics, and also painfully slow.

The difficulty was scale. Toy worlds could be described completely, but the real world could not. A program might prove a theorem or move a block in a clean laboratory yet fail at recognising a chair from a new angle, understanding an ambiguous sentence, or knowing the countless unstated facts humans use without noticing. This became known as the commonsense knowledge problem. Search spaces also exploded: a method that works for a small puzzle can become hopeless when every step branches into many possibilities.

Neural networks hit their own wall. In *Perceptrons* (1969), Marvin Minsky and Seymour Papert showed that a single-layer perceptron cannot compute some simple functions, such as exclusive-or, and questioned how such limitations could be overcome. Multilayer networks could in principle do more, but researchers lacked an effective general method for training them. Funding and enthusiasm drained away. The lesson was not that either approach was worthless; it was that narrow success had been mistaken for a general solution.

![The Mark I Perceptron](images/detail-mark-i-perceptron.png)

*The Mark I Perceptron, from its operator’s manual: a room-sized learning machine that adjusted its connections from examples. John C. Hay and Albert E. Murray, public domain, via Wikimedia Commons.*

## The AI winters

AI history is often told through its “winters”, periods when funding, jobs, and prestige contracted after promises went unmet. The first came in the 1970s. In Britain, the 1973 Lighthill report judged that AI had failed to achieve its grand objectives and recommended drastic cuts, with lasting effects on British research. In the United States, defence funders who had supported ambitious work on speech understanding and general intelligence grew sceptical. Researchers did not stop working, but many learned to call their work something else.

Then, in the early 1980s, expert systems revived the field commercially. These programs encoded the knowledge of human specialists as if–then rules and applied them to tasks such as configuring computers or diagnosing faults. Companies invested heavily, specialised hardware was built to run Lisp efficiently, and AI once again looked like an industry. But expert systems were brittle: outside their narrow domain they failed abruptly, and maintaining thousands of hand-written rules became expensive. When cheaper general-purpose computers undercut the specialised machines and the systems disappointed, investment collapsed again in the late 1980s and early 1990s — the second AI winter.

The winters are sometimes treated as embarrassments, but they carry the field’s most useful warning. Progress in AI has repeatedly been real and repeatedly oversold. A demonstration in a constrained setting does not show that the general problem is solved, and timelines offered at moments of excitement have a poor record. Each winter also pushed researchers toward more rigorous, measurable methods — which is how the field rebuilt itself.

![Shakey the Robot at the Computer History Museum](images/detail-shakey-robot.jpg)

*Shakey the Robot (1966–1972), preserved at the Computer History Museum: an early attempt to combine perception, planning, and action in one machine. The wub, CC BY-SA 4.0, via Wikimedia Commons; resized.*

## The quiet rebuilding: learning from data

While public attention faded, the foundations of modern AI were being laid. In 1986 David Rumelhart, Geoffrey Hinton, and Ronald Williams popularised backpropagation, an efficient way to train multilayer neural networks by propagating errors backward and adjusting every connection. Backpropagation did not immediately produce today’s deep learning — computers were too slow and datasets too small — but it answered the training problem that had stalled perceptrons. Yann LeCun and colleagues later showed convolutional networks reading handwritten digits, an early practical success in document recognition.

More broadly, AI shifted from hand-written rules toward statistical learning. Methods such as support vector machines, Bayesian networks, and decision trees learned patterns from data and were judged by performance on held-out test examples. Speech recognition, machine translation, spam filtering, and recommendation systems improved steadily, often without calling themselves AI at all. Computing also changed: the internet produced vast amounts of text and images, and graphics processors, built for games, turned out to be excellent at the matrix arithmetic neural networks need.

Public milestones marked the change. In 1997 IBM’s Deep Blue defeated world chess champion Garry Kasparov, mainly through fast search and hand-crafted evaluation rather than learning. In 2011 IBM’s Watson won the quiz show *Jeopardy!*, combining language processing with large-scale retrieval. Neither system was generally intelligent, but each showed what specialised engineering plus enormous computation could do. The stage was set for a method that could learn its own representations instead of relying on features designed by people.

## 2012 and the deep learning breakthrough

The turning point most often cited is 2012, when AlexNet, a deep convolutional neural network trained on graphics processors, won the ImageNet image-recognition competition by a wide margin. ImageNet supplied more than a million labelled photographs across 1,000 categories — data at a scale earlier vision research rarely had. AlexNet’s error rate was so much lower than the runner-up’s that the field changed direction within a few years. Techniques that had been minority interests, such as rectified linear units and dropout, became standard, and deep learning spread to speech, translation, and medicine.

It is worth being precise about what changed. The core ideas — neural networks, backpropagation, convolution — were decades old. What arrived together were large labelled datasets, cheap parallel computation, better training methods, and a community ready to share code and benchmarks. Deep learning was less a single invention than a convergence. That pattern recurs in AI history: an idea waits, sometimes for a generation, until the surrounding conditions let it work at scale.

The results quickly exceeded image classification. In 2016 AlphaGo defeated Lee Sedol, one of the world’s strongest Go players, combining deep networks with tree search and self-play; Go had been considered too intuitive for brute force. Generative models learned to produce images and text, reinforcement learning mastered games, and protein-structure prediction was transformed by deep networks. AI moved from a research specialty into infrastructure used by billions of people, often invisibly, in search, translation, photography, and recommendation.

## Transformers and the generative era

In 2017 the paper “Attention Is All You Need” introduced the transformer, an architecture built around attention: a mechanism that lets a model weigh which parts of its input matter for each part of its output. Transformers process sequences in parallel far more effectively than earlier recurrent networks, so they scale well on modern hardware. Trained first for translation, the architecture soon underpinned large language models — networks trained on vast text corpora to predict the next token, then adapted to follow instructions, answer questions, write code, and hold conversations.

Scale became the era’s central fact. As models, datasets, and computation grew, capabilities improved in ways that were sometimes predictable and sometimes surprising: translation, summarisation, reasoning-like problem solving, and image generation all advanced rapidly in the early 2020s. Multimodal systems combined text with images and audio, and diffusion models made image synthesis widely accessible. For the first time, AI became something the general public used directly every day, rather than a hidden component of other products.

The same scale raised old questions in new forms. Large models can produce fluent falsehoods, reproduce biases in their training data, memorise copyrighted text, and consume large amounts of energy. Their training data, evaluation, and deployment became matters of public policy, not only engineering. And as in earlier booms, claims ran ahead of evidence: fluent conversation revived debates about understanding and consciousness that Turing had tried to sidestep in 1950, while the practical questions — reliability, accountability, cost, and control — proved harder than the demonstrations suggested.

## What the history teaches

Read as a whole, AI history offers a few durable lessons. First, intelligence turned out not to be one problem. Chess, vision, language, planning, and common sense yielded at different times, to different methods, and success in one did not automatically transfer to the others. Second, methods matter less in isolation than in combination with data, computation, and evaluation; perceptrons, backpropagation, and attention each waited for their moment. Third, the field advances fastest when claims are tied to shared benchmarks and reproducible results, and it stumbles when demonstrations are mistaken for general competence.

It also teaches humility about prediction. Experts in the 1960s expected human-level intelligence within a generation; experts in the winters doubted the field had a future at all. Both were wrong in instructive ways. Today’s systems are genuinely more capable than anything earlier researchers built, and genuinely limited in ways their fluency conceals. Holding both facts at once is the historical perspective.

The next chapter is unwritten, and this article will not pretend to know it. But the pattern of the past suggests what to watch: not only bigger models, but better data, cheaper computation, more honest evaluation, and methods that combine learning with reasoning, memory, and tools. Artificial intelligence began as a question about whether machines could think. Seventy years after Dartmouth, the more useful question is narrower and harder: which tasks, under which conditions, can these systems be trusted to do — and how would we know?

**At a glance**

| Item | Detail |
|---|---|
| 1936 | Turing defines the abstract machine that formalises computation |
| 1943 | McCulloch and Pitts model a neuron as a logical unit |
| 1950 | Turing proposes the imitation game |
| 1956 | Dartmouth workshop; “artificial intelligence” names the field |
| 1957–1960 | Rosenblatt’s perceptron and the Mark I learning machine |
| 1969–1973 | *Perceptrons* and the Lighthill report; first AI winter |
| 1980s | Expert-system boom, then the second AI winter |
| 1986 | Backpropagation popularised for multilayer networks |
| 1997 / 2011 | Deep Blue beats Kasparov; Watson wins *Jeopardy!* |
| 2012 | AlexNet wins ImageNet; deep learning takes off |
| 2016 | AlphaGo defeats Lee Sedol |
| 2017 | Transformer architecture introduced |
| 2020s | Large language and multimodal generative models reach the public |

**Sources**

- [Turing, A. M. 1950 — Computing Machinery and Intelligence](https://doi.org/10.1093/mind/LIX.236.433)
- [McCarthy, Minsky, Rochester & Shannon 1955 — A Proposal for the Dartmouth Summer Research Project on Artificial Intelligence](https://jmc.stanford.edu/articles/dartmouth/dartmouth.pdf)
- [McCulloch & Pitts 1943 — A Logical Calculus of the Ideas Immanent in Nervous Activity](https://doi.org/10.1007/BF02478259)
- [Rumelhart, Hinton & Williams 1986 — Learning representations by back-propagating errors](https://doi.org/10.1038/323533a0)
- [Krizhevsky, Sutskever & Hinton 2012 — ImageNet Classification with Deep Convolutional Neural Networks](https://papers.nips.cc/paper/4824-imagenet-classification-with-deep-convolutional-neural-networks)
- [Silver et al. 2016 — Mastering the game of Go with deep neural networks and tree search](https://doi.org/10.1038/nature16961)
- [Vaswani et al. 2017 — Attention Is All You Need](https://arxiv.org/abs/1706.03762)
- [LeCun, Bengio & Hinton 2015 — Deep learning](https://doi.org/10.1038/nature14539)
- [Computer History Museum — AI & Robotics timeline](https://www.computerhistory.org/timeline/ai-robotics/)
- [Wikimedia Commons — ENIAC programmers](https://commons.wikimedia.org/wiki/File:Glen_Beck_and_Betty_Snyder_program_the_ENIAC_in_building_328_at_the_Ballistic_Research_Laboratory.jpg)
- [Wikimedia Commons — Alan Turing in 1936](https://commons.wikimedia.org/wiki/File:Alan_Turing_(1912-1954)_in_1936_at_Princeton_University.jpg)
- [Wikimedia Commons — Dartmouth proposal](https://commons.wikimedia.org/wiki/File:A_Proposal_for_the_Dartmouth_Summer_Research_Project_on_Artificial_Intelligence,_by_John_McCarthy_et_al,_1955.pdf)
- [Wikimedia Commons — Mark I Perceptron](https://commons.wikimedia.org/wiki/File:Mark_I_Perceptron,_Figure_2_of_operator%27s_manual.png)
- [Wikimedia Commons — Shakey the Robot](https://commons.wikimedia.org/wiki/File:SRI_Shakey_robot,_1969,_Computer_History_Museum.jpg)
