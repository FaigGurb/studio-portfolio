---
title: Start AI automation with a baseline, not a model
description: The cheapest way to find out whether an AI project is worth building is to try the simplest thing that could work.
date: 2026-12-09
translationKey: ai-baseline-first
tags: [ai, automation, engineering]
---

Many AI projects start with a technology choice: *we should use a large language model for this*. We prefer to start with a smaller question: *what is the simplest thing that could work, and how good is it?*

## The baseline

A baseline is a deliberately simple solution: a keyword rule, a spreadsheet formula, or a small statistical model trained on a few hundred real examples. It is cheap to build, cheap to run and easy to understand.

Our [Message Router](/work/lab-message-router/) in the Lab is an example. It is a Naive Bayes classifier, an idea several decades old, trained on a few dozen sentences. It runs in your browser in a few kilobytes of code. It is not production quality, but it already routes many typical messages correctly, and it shows the shape of the problem immediately.

## What a baseline tells you

1. **Whether the data supports the idea.** If a simple model cannot find any signal, a large one will often just be more confidently wrong.
2. **What "good" means.** Once you have a number for the baseline, you can judge whether a more expensive approach is actually better, and by how much.
3. **Where the hard cases are.** The messages the baseline gets wrong are exactly the ones worth studying, and often the ones a human should keep handling.

## Then decide

Sometimes the baseline is enough, and the project is finished in days instead of months. Sometimes it clearly is not, and you move to a larger model knowing exactly what improvement you are paying for, including the running cost per request.

Either way, you make the decision with evidence. That is the part of AI work we care about most.
