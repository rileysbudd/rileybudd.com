---
title: 'Liquefying Data.'
description: 'A look at the developing hyper shapes of information with the advent of artificial intelligence.'
author: 'Riley Budd'
publishedDate: 2026-02-16
tags: []
draft: false
---

## Who is this message for?

That’s a very good question to ask whenever you have something important to say. No matter how well constructed the argument may be, a two-year-old will simply refuse to accept a doctoral dissertation as a valid argument for bed time. Likewise, a thesis review board is unlikely to be compelled by that toddler’s favorite storybook.

The two-year-old wants the storybook, and the professor wants the thesis, even if both of them happen to discuss rockets.

We understand the significance of context intuitively (you don’t shout “fire” in a movie theater) and recognize roles as part of that context (an audience listens to a speaker, not the other way around).

To provide that context here: my aim is to provide a framework for understanding what information tools have looked like until now, what is changing, and why. I hope that framework will be useful for engineers making design decisions, and clarifying for others who want to understand how artificial intelligence might affect them.

## Why are we giving shapes to information?

What we’re actually doing here is giving information technology a set of ***dimensions***, which, depending on how we choose to visualize those dimensions, would give a particular medium some shape.

Let’s take, for example, “distributability” and “reproducibility” as characteristics of an information sharing format.

A highly distributable communication medium would be easily spread to many people - like an electronic image file. It’s easy to copy and pass around to thousands, or perhaps millions of people. On the other hand, a medium with lower distributability might be a book. It’s a fair bit harder to copy, and if you pass it around to more than a few people it’s liable to be worn through in short order. It can also only be used by one person at a time.

An electronic image file is likewise much more reproducible than a book (since the file can be copied/pasted), though reproducibility is still a distinct dimension from distributability. You could imagine something like a live speech being easy to distribute (many people see it at once) but impossible to reproduce if not recorded live.

Something like an original work of art would be much more difficult to reproduce than the book or the file, making its reproducibility lower than both of them.

Now that we have a couple characteristics of informational media, we can compare different formats.

![](/images/essays/liquefying-data-1.png)

The format you choose will depend on the message, the recipient(s), and the surrounding context in which the message must be delivered. If you’d like to give a rousing speech to an entire nation, you’ll need something with high distributability, like a television or radio network. If you want to send your lover a spicy image at 1am you might want to limit the reproducibility, in which case a disappearing message over Snapchat would be better.

There are, however, other dimensions we could consider. Suppose what you’d like to convey is deeply emotional: you might want a medium that allows for deep immersiveness like film or virtual reality.

Maybe what you’d like to convey needs to be accessible to humans in 10,000 years. In that case, durability would be important, and you’ll be better served by a stone tablet than a letter, or even an email (though theoretically you could schedule an email to be sent at some point years in the future).

If you understand the message you wish to convey, we can then look at the “shapes” of different media along the important dimensions to determine which is best to use.

When it comes to engineering new technology, we can also contemplate what it would be like to create new media formats along dimensions where current formats struggle.

## How could we characterize different media formats?

We can characterize different media along whatever dimensions we choose (and potentially ignore dimensions that provide no value for our use case). The value of choosing to identify a given dimension and use that dimension to compare one format to another is, again, driven by the message, recipient(s), and context.

For the sake of argument, let’s explore a universe where you only have three possible formats with which to communicate: stone tablets, virtual reality, and tweets.

Legal contracts, deeds, laws, and other information that needs to persist over time and doesn’t change very often would most likely end up on the stone tablets. Tweets would probably handle most market activity, as well as coordinating between people. Entertainment and education would take place in virtual reality.

This happens because each of these formats has different strengths, with those strengths separately suited to different purposes.

![](/images/essays/liquefying-data-2.png)

Now let’s imagine some individuals in this hypothetical universe begin to complain that everything they send back and forth between friends and family is public, since most of the messaging activity is taking place through tweets. At this point, some enterprising individual identifies the gap in the market, and creates WhatsApp. It still functions as a messaging service, but now those messages can be kept relatively private.

In doing this we could say they’ve added some new dimension to the available medium formats: accessibility and specificity. People can now define who they would like the messages they send to reach, and only the people meant to see those messages can.

For the sake of interest, here’s a list of medium dimensions I identified (skip to the next section if this is more dense than what you want):

**Experiential Dimensions:**

* **Interactivity** (How much does the user’s agency influence the experience?)
* **Immersibility** (How rich is the experience? Virtual Reality is immersive, a textbook is not.)
* **Profundity** (How deeply can you cover a topic? A textbook is deep, a tweet is not.)
* **Specificity** (How targeted or broad is the audience?)

**Distribution Dimensions:**

* **Reproducibility** (How much effort does it take to copy? A Google Sheet is easy to copy, a tombstone is not.)
* **Distributability** (How much effort does it take to share it with others? A text message is easy, a classified document is not.)
* **Traceability** (How much effort does it take to verify the origin?)
* **Asynchronicity** (Can separate people access it at separate times?)
* **Concurrency** (How many people can access it at the same time?)
* **Accessibility** (How much effort does it take to get your hands on it?)

**Categorizational Dimensions:**

* **Searchability** (How much effort does it take a person to find what they’re looking for?)
* **Indexability** (How clear are the attributes along which this information should be catalogued?)
* **Granularity** (How big is the smallest consumable chunk?)

**Others:**

* **Mutability** (How much effort does it take to change it if needed?)
* **Durability** (How long does it last after it’s been made?)

## What does this mean when it comes to Artificial Intelligence?

When video games were popularized in the early days of personal computing they introduced high degrees of interactivity. Push this button and the media changes (a character moves or a spaceship shoots a laser). Before that you really just had choose-your-own-adventure books and maybe something else, but generally information was static. Once created it stayed that way.

With AI we are experiencing another dimensional shift. Artificial intelligence creates interactive experiences, but those experiences go from being highly deterministic (I type “a” and see the letter “a” appear on screen, or I search for “cat videos” on YouTube and see a ton of cat videos in the discovery feed) to being far more nuanced (I ask for outside input on my relationship and get a personalized answer).

We have with this the introduction of ***“malleability”*** as another dimension that allows information to “liquefy” and flow into whatever format the recipient needs. In other words, the dimensions of a medium can shift.

With the example of the toddler and the professor from before, information about rocketry was trapped in two different static shapes (the storybook vs. the thesis). The creator had to “freeze” the information into a static hyper-shape ***before*** distribution.

***Now that creator can generate information that morphs to fit the context in situ***. The source of the information is stored in a high-dimensional latent space (within parameters that define the behavior of a model), and the “shape” that a user might interact with is rendered at the point of consumption.

In theory, a responsive system which is aware of the user’s comprehension level (this would be relevant context to measure for a prediction algorithm!) can now change that hyper-shape in real-time based on that user’s needs.

The professor and toddler now access the same data stream, but that data stream will reshape itself in real-time to fit their respective cognitive apertures and general interests. ***The information presented changes based on who is looking at it***.

Sound a little crazy? Well, it’s already in production. Features like the discovery feed of YouTube, or the social feeds of TikTok, LinkedIn, and Instagram are powered by exactly this type of architecture. ***The information you see through those platforms is hyper-specific to you.***

Kids on YouTube get friendly cartoon crocodiles and Blue’s Clues, while the professor gets computational thermodynamics. A model of your preferences is built on the basis of your past engagement behavior, and that past engagement behavior informs what you’ll see and engage with next. This is what people often talk about when referring to “the algorithm”.

***As a consumer of AI-driven products,*** you’ll want to mind the signals you give out to AI-based systems, because they are dynamically responding to your behavior. Communicate with LLMs as you want them to communicate back to you. Like and engage with the content on your social feeds that you would like to see more of. ***Create intentional signal for the models to pick up on.***

***As a builder of AI-driven products,*** you have to clearly outline the set of options you’d like your algorithms/programs to have access to. For example, a text-to-speech program can only replicate a laugh if at least some of your audio tokens in training include a person who is laughing.

Also, an LLM discussing rocketry cannot do so without access to reliable information about rocketry. If your training data is flat people who want depth will not care, ***so curate your data.***

***As an architect of AI-driven systems,*** you get to define what qualifies as “reasonable output”. A food classification model which reads pictures and allows for viable output categories of [“hot dog” or “not hot dog”](https://www.youtube.com/watch?v=ACmydtFDTGs) is much less useful than a model which allows for “hot dog”, “pizza”, “doughnut”, etc.

Your models will, generally speaking, encounter a chaotic and random set of possible inputs (prompt input from users, video data of a cyclist taken by an autonomous car, and so forth). It’s your responsibility to identify and label the contextual information from that chaotic input that is relevant to the decision-making your models are going to automate, ***as well as the universe of decisions that model is allowed to make***.

Also you cannot make decisions with data you do not have, so in the autonomy stack ***perception quality matters***. Get better cameras, richer text data, etc.

***To wrap this up:*** I’m optimistic for a future with artificial intelligence in it. Behind the scenes there are already positive changes that artificial intelligence has brought to industry, and as the algorithms penetrate the consumer-facing world I think we’ll see more new and exciting things.

The biggest capacity that malleability introduces to computers (as well as the robots and machines directed by them) is an ability to respond to changes in the environment, even when that environment is chaotic and unpredictable. The important bit to remember is this: we are the creators of the reality we experience, so ***design your products (and curate your data) to respond to environments (user identity, sensor data, etc…) along the dimensions that matter.***

---

