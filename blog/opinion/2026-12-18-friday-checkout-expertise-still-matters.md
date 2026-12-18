---
title: "Friday Checkout: Expertise still matters"
date: 2026-12-18
description: What I learned from deleting tools and instructions from my coding-agent workflow.
---

![A sculptor uses a mallet and chisel to shape a curve in a block of stone.](../../images/friday-checkout-expertise-still-matters.webp)

I did a little exercise this week.

For a while now, I've been asking Codex why some of my tasks were taking so
long to complete.

This week, I took a closer look at the reasoning traces, failed tool calls
and filesystem searches that took minutes because vendor directories such as
`node_modules` were being included in the searches.

I then ran a prompt with one overarching instruction:

**Delete mercilessly!**

- Delete all unnecessary fallback logic, conflicting instructions and
  repeated instructions scattered across multiple skills.
- Look through active threads and identify searches that took more than
  1,000 milliseconds.
- Look for custom tools whose functionality is already built into Codex or
  Claude and delete them.
- Look through my temporary directory for one-time scripts that have been
  called repeatedly or recreated in slightly different ways. Turn them into
  reusable tools and delete the temporary versions.
- Look through abandoned worktrees. Raise PRs for work that never landed. For
  work that already landed, delete the worktrees and any temporary data they
  left behind.

Since I ran this prompt, I've observed more efficient runs on my tasks.

Some of my skills shrunk from 300 lines of instructions to 90. In one tool
alone, I observed around 10,000 lines of code being deleted.

A few lessons from this exercise:

## 1. Coding agents are additive by default

Every observed misbehaviour becomes another instruction in `AGENTS.md` or in a
skill. Every refactor or change of mind introduces another layer of
indirection or fallback logic.

Over time, you accumulate technical debt in the very environment you've built
to make your agents more efficient.

I think this is one of the biggest weaknesses of coding agents right now,
perhaps owing to their generative nature.

## 2. AI is eating up the harness

A lot of what was deleted from my workflow were tools and instructions I had
added to help agents behave the way I wanted.

But agents have evolved considerably since 2025. Some of the things I put in
place to compensate for their limitations are now getting in their way.

It's worth periodically revisiting the assumptions under which you built
your agentic workflows.

## 3. You should have evaluations and tests that allow you to make these kinds of deletions

All my skills had behavioural evaluations, including tool calls where
necessary.

This allowed Astra to verify that, after the deletions, the agents still
behaved as expected.

The same engineering practices that give us the confidence to delete
thousands of lines of code from a codebase apply to the systems we build
around agents.

## Finally: Knowing where to look

And this brings me back to something I still believe: expertise matters.

When you're vibe coding, it's easy to keep prompting away, hoping the next
prompt will fix the problem.

When you've spent years as a software engineer, you know where to look. You
know what to look for. You know the words to use.

I’m speaking specifically about software engineering because that’s what I do. But this applies to anything you’re good at.

A mathematician prompts an AI to solve a maths problem differently than a plumber would. And a DIYer asks for help with a plumbing problem differently than a plumber would.

You hold the tool differently.

And that’s Friday Checkout, see you next week.
