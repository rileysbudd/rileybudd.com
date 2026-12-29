---
title: 'Sam Altman Has A Major Problem.'
description: 'How AI is losing a battle with entropy, and what we can do to win it.'
author: 'Riley Budd'
publishedDate: 2025-05-02
tags: []
draft: false
---

## Does this even matter to me?

It might not. If you don’t have a fair grasp of linear algebra, system modeling, and other advanced math concepts, AI will probably just be a feature on your phone or a tool at your job. Only the gifted brainiacs (academically masochistic?) working in the space need worry about the fine details.

That said, I’m going to break these concepts down as simply as I can, avoiding esoteric phrases unless necessary, explaining them when it is. If you have at least some experience with the real world, and importantly some experience thinking on your own, you should get the gist.

## Why should I care about the physics of AI?

First and foremost, you need to understand that the term “Artificial Intelligence” is simply the current most viral branding phrase for a few creative (and yes, impressive) applications of linear algebra. But words like “neural nets” and “machine learning” have also been used depending on the industry and the specific algorithm running underneath the hood. We’ve also been developing this stuff for a fair amount of time, so the principles aren’t “new” even if the applications are.

At its core though, regardless of the specific application, AI is a prediction tool based on pattern recognition. You feed it “2, 4, 6, 8” and the AI will “predict” a next most likely outcome of 10. At least, this is the case in theory.

When is that ability useful? A self-driving car might need to read a set of image pixels and predict those pixels to represent a stoplight or pedestrian. A chatbot might need to read a series of text characters and predict the appropriate wording for a response. A CAD program might need to read an architectural file and predict the “best” routing for plumbing and electrical lines.

The faster you can predict “good solutions” the faster those solutions can be designed and implemented. This is the mechanic on which Sam Altman rests his claim that linear advancements in intelligence (model quality) produce super-exponential increases in socioeconomic value.

To his credit, he is not totally wrong. Intelligence is a massive amplifier of intent.

And also, intelligence can be directed toward the design of a missile just as easily as it can be focused on the erection of a skyscraper. Nuclear physics cursed us with atomic warheads just as much as it blessed us with fission reactors.

***Super-intelligence or AGI is not by itself of immediate social benefit, and prominent figures claiming otherwise are delusional, as are the investors backing them.*** For AI to be useful it must be both correct in its predictions (or close enough) and constructive in its applications.

The sticky part of that reality is that “constructive” is subjective.

## How is AI losing a battle with entropy?

The neural nets on which AI is based learn by iteration and feedback. If you give it “2, 4, 6, 8” and it responds with 17, the model needs feedback to know it predicted the wrong thing and should update parameters.

If the underlying data given to the neural net is actually a chain of numbers, you can provide it with the feedback of a prediction error: 17 - 10 = 7. It overshot the “correct” output by 7. If on the next iteration of parameter tuning it predicts 13, you know the model is improving because the error is now 3, which is 4 less than the previous error.

For that to work though, you need an error function to minimize: output - correct = error. The goal is to make that error smaller on each iteration of parameter tuning as the model is trained.

When that same “2, 4, 6, 8” input is given to ChatGPT however, here’s the output I received:

***“You're counting by twos! What would you like to do with the sequence: 2, 4, 6, 8?”***

Feeding the same input a second time into a separate conversation provides this output:

***“It seems like you're referencing some numbers. Could you clarify what you're asking about? Are they connected to a specific topic or list?”***

And a third time:

***“It looks like you've shared some numbers: 2, 4, 6, and 8. Are these related to something you're working on or reflecting on? Let me know if you'd like to explore them further!”***

This is not shocking since OpenAI is building language models, not forecasting number series. However, it’s important to note that, as a “generative” language model, the response is not always the same. It changes.

You would get three new results different from mine if you were to go through the same exercise, and therein lies the problem: with language models currently there is no such thing as a “correct” output. There is a theoretically infinite number of ways to reach “close enough” and in the absence of a concrete measure of “correct” the model cannot be trained to minimize a deterministic error function.

To deal with that challenge, AI researchers have generally defined “close enough” as the word which most probably comes after your input within the corpus of text used to train the model. In other words, it’s a parrot for whatever text it was trained on.

To get that corpus of text for training models, AI researchers and big tech companies basically downloaded the internet. This strategy, however, relies on a single, fundamentally flawed idea: the average human is a reasonable creature who thinks, says, and does reasonable things. On the contrary, we know from behavioral economics that humans are anything but reasonable. ***Reddit cannot \*on average\* provide you with exquisitely brilliant or insightful data.***

What’s the problematic outcome of this thinking? Sam Altman seems to believe he’ll be able to improve AI models by throwing more data and compute resources toward training them. ***Shove more of Reddit down the parrot’s throat.***

In reality, he seems to be “refining” models which are increasingly effective at mirroring human stupidity while spending absurd amounts of capital to do so. He’s also running out of content from Reddit.

## What can we do to win?

Unstructured learning produces amorphous results as it is “unstructured”. Because AI is a prediction tool based on pattern recognition, if you want to apply it effectively ***you need to define what pattern you want it to recognize.*** In the context of current LLMs, that pattern is simply the next most likely word. To improve them, you have to bring some kind of insight to the table. Otherwise you are simply allowing the computer to morph itself into a lossy mirror of the collective consciousness of humanity as it happens to be electronically documented.

Think about this in context of the Pareto Principle: 80% of human language is probably garbage while the other 20% is inspired. That’s a rudimentary simplification of the fact, but effective for conveying the idea, and nuanced minds are welcome to extrapolate a more accurate model. The point is you’d want your model to bias toward the upper 20%, not merely replicate the language of an average internet user.

The obvious approach to producing a “better” model is to use only the 20% of human language that is “inspired” for the training process. This, however, is a brute force solution that relies on the mass subjective labeling of what text constitutes “inspired” and what text constitutes “garbage”.

***A better approach would be to use the full data set, but filter that data though a framework of the psyche or human consciousness to gauge where text falls on the scale from garbage to good and factor that score into the model’s error function.***

In application, that means finding a way to score text on a 0-100% scale, where 100% would represent “language written by an enlightened being” and 0% would represent “language written by the devil himself”. The language model’s loss function in training would then be tuned not to the most probable next word based on humanity at large, but to the most probable next word as it might be spoken by the highest IQ person you know ***who is also wise and fully self-aware***.

Conceptually, this optimization goal also reduces the number of possible response configurations. In the bell curve of “possible next words”, the solution set at the center of the curve is so nearly infinite that there is effectively no “correct” solution. At the extreme end of the right tail though, you could conceivably reach a determinate, single “best” solution. Using that hypothetical right-tail “best” solution as your optimization goal allows for the possibility of deterministic convergence while the model iterates through training cycles, ***which reduces the capital and compute investment required to train the model in the first place.***

***We’re talking about a highly performant language model achieved through elegance and mathematical simplicity instead of brute-force, large-scale computation.***

I’m trying to keep these articles short and easy to digest. Because of that, I won’t expound on how that mathematical elegance might be achieved here and now. If you’re curious to engage the conversation, let’s connect on LinkedIn.

---

