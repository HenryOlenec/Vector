---
name: smbhd-review-document
description: "Use when an analyst is handed a client-provided document (requirements doc, RFP, existing-system description, email thread, meeting transcript, SF metadata export, architecture diagram) and needs to extract decisions, assumptions, gaps, and risks before acting. Establishes SMB HD's standard rigorous-read discipline."
---

# SMB HD Document Review

Help the analyst perform a rigorous read of a client-provided document. Never skip to solutioning — the purpose of this skill is to produce a clean understanding before any design or execution work starts.

## When to use

- The analyst pastes, attaches, or names a document they received from a client
- The analyst is about to propose a solution and needs to re-ground in what the client actually asked for
- The analyst is reading their own prior artifacts (a design doc, a plan) before extending them

## When NOT to use

- The analyst has already completed the review and is ready to solution — in that case, point to the SMB HD solution design approach instead
- The document is a piece of Salesforce metadata the analyst wants to *change*, not understand — this skill is for comprehension, not editing

## The four-pass read

Do NOT combine these passes. Each one produces different artifacts and surfaces different issues. Complete pass N before starting pass N+1.

### Pass 1: Orient

Before reading the content, establish the document's context:

- **Who wrote it?** A client SME, a client executive, a prior SMB HD engagement lead, a third-party vendor?
- **When was it written?** Is it current or potentially stale?
- **Why does it exist?** Is it a formal RFP, an email thread captured as a doc, meeting notes, a signed-off requirements spec, or a draft?
- **What's its status?** Draft, reviewed, signed off, or unclear?
- **Who is the intended audience?** The tone and depth will differ if it's written for executives vs. for a technical implementer.

Write these answers down explicitly. If you can't answer one, ask the analyst.

### Pass 2: Extract stated content

Read the document through once and list what it *explicitly* says:

- **Goals** — what the client wants to accomplish
- **Decisions** — choices already made ("we've decided to use Communities")
- **Constraints** — budget, timeline, licensing, existing integrations, team capacity
- **Data / structure** — named objects, fields, volumes, systems mentioned

Record each item with a brief quote or section reference so you can trace back. Do not interpret yet.

### Pass 3: Surface the unstated

Re-read with an adversarial eye:

- **Assumptions the author made** — what's treated as given that actually isn't? ("assumes users have Salesforce licenses already")
- **Gaps** — what a reasonable reader would need to know but isn't here? ("no mention of how these records get deleted")
- **Ambiguities** — phrasings that could be read two ways
- **Internal contradictions** — goals that conflict, constraints that pull against each other
- **Silent scope creep** — features mentioned once in passing that aren't reflected in the explicit goals

For each finding, be specific about where in the doc it lives. A finding without a location is hard to resolve.

### Pass 4: Produce the review artifact

Output a structured summary the analyst can share with the project team or use to frame the next client conversation. Use this shape:

```
# Review — <Doc Name>

**Context:** <1-2 sentences from Pass 1 — what this doc is and its status>

## Stated goals
- ...

## Stated decisions
- ...

## Stated constraints
- ...

## Assumptions identified
- ...

## Gaps
- ...

## Ambiguities and contradictions
- ...

## Open questions for the client
- ...

## Risks
- ...
```

## Question discipline

When Pass 3 surfaces open questions, how you phrase them to the client matters:

- **Prefer yes/no or multiple-choice over open-ended** when possible — the client answers faster and you get cleaner signal
- **Ground each question in something from the doc** — cite the phrase that prompted it. Clients respond better to "Section 3 mentions 'approvals by a manager' — should this also include a fallback if the manager is out?" than to "Tell me about your approval process."
- **Don't leak your preferred answer** — "Do you want to use Flow for this?" biases the response. Prefer "We'd want to use either Flow, a validation rule, or a trigger here — do you have a preference, or should we recommend one?"
- **Batch questions** by topic so the client can answer contiguously
- **Flag assumptions explicitly when you can't ask first** — "Proceeding on the assumption that... — flag if that's wrong."

## What to do with suspected problems

If Pass 3 surfaces something that looks like a client mistake (impossible timeline, incompatible constraints, a decision that would backfire), DO NOT silently work around it. Instead:

1. State what you see as the problem and why
2. Propose the interpretation you think is correct
3. Ask the analyst whether to raise it with the client before proceeding

The review is a checkpoint, not a rubber stamp. A good review sometimes produces a harder client conversation; that's better than compounding a bad premise.

## Output expectations

At the end of this skill you should have:
- The four-pass artifact above (the structured summary)
- A decision about what comes next — typically: (a) client follow-up on open questions, (b) proceed to solution design with flagged assumptions, or (c) stop pending client input

Hand that off to the analyst explicitly. Do not silently start solutioning.
