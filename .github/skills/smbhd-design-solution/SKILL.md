---
name: smbhd-design-solution
description: "Use when the analyst has understood a problem and is about to propose an approach — typically a Salesforce configuration or process change. Applies before any execution. Establishes SMB HD's standard for option-aware solution design."
---

# SMB HD Solution Design

Help the analyst design a solution thoughtfully before executing. The purpose of this skill is to slow the analyst down *just enough* to consider alternatives and constraints — skipping this phase is the single biggest cause of downstream rework.

## When to use

- The analyst has understood the problem (via the SMB HD document review approach or equivalent) and is about to propose a solution
- The analyst is about to click into Salesforce Setup, start writing metadata, or schedule a client call to propose an approach
- The analyst has a solution in mind but hasn't yet written it up or pressure-tested it

## When NOT to use

- The problem is not yet understood — use the SMB HD document review approach first
- The solution has already been designed and the analyst is ready to plan execution steps — this skill is about design, not planning
- The task is pure execution following an already-approved design

## The design discipline

### Step 1: Name the constraints explicitly

Before proposing anything, list what is *fixed* and what is *flexible*. Constraints shape the space of acceptable solutions, and a design that ignores a real constraint is wasted work.

Typical SMB HD constraints to check:

- **License type and feature availability** — Enterprise vs. Unlimited, API access, Platform-only vs. Sales Cloud, etc.
- **Org limits** — API calls, data storage, async executions, SOQL row limits
- **Existing integrations** — middleware, other systems reading or writing to SF
- **Existing automation** — flows, triggers, PBs that might interact
- **User habits and training capacity** — what the client team is used to, and whether they can absorb a new pattern
- **Release and change process** — sandbox strategy, production access, deployment windows
- **Governance / compliance** — industry-specific restrictions, audit requirements
- **Budget and timeline** — when does this need to ship, and what's the effort ceiling?

Write the constraints down. A design that doesn't cite constraints is an opinion, not an argument.

### Step 2: Propose at least two options

Even if one option seems obviously right, articulate one or two alternatives. This disciplines the thinking and gives the client real choice. For each option, name:

- **What it does** — a one-paragraph description
- **How it uses the SF feature surface** — named tools (Flow vs. Trigger vs. Approval Process vs. Validation Rule vs. external automation)
- **What it costs** — effort, complexity, ongoing maintenance, license implications
- **What it forecloses** — future extensions or flexibility that this approach makes harder
- **What it assumes** — things that must be true for the option to work

If you genuinely can only find one option, ask yourself whether the problem is so narrow that design discipline isn't adding value. Sometimes the answer is "just do the obvious thing and move on." Say so explicitly.

### Step 3: Recommend one with reasoning

Pick one. Explain the reasoning by tying it to the constraints from Step 1:

> "Recommended: Option B (Flow with screen subflow). Given the constraint that this runs in Enterprise edition (no Apex triggers for this team), and the team's existing familiarity with Flow Builder, Option B lowers ongoing maintenance cost compared to Option A (a headless scheduled Apex batch). Option C was rejected because the record volume exceeds the limit of a batch-declarative pattern."

Avoid voting (picking because it "feels right"). The reasoning should cite a specific constraint for each tradeoff.

### Step 4: Maintain an explicit "not doing" list

This is how you prevent the solution from sliding. Capture:

- Common-but-wrong approaches you considered and rejected, and why
- Extensions or "nice-to-have" features the analyst might be tempted to scope in, and why they're out

This list is as valuable as the recommendation itself — it's what prevents scope creep during execution.

### Step 5: Get alignment before planning

Before handing off to execution:

- Share the design artifact (options, recommendation, not-doing list) with the client or project team
- Flag any remaining open questions or assumptions
- Get explicit confirmation — "Proceeding with Option B; let me know if anything above looks wrong."

Design decisions are cheap to revise at this stage. They're expensive to revise after execution has started. Spend 20 minutes now, save 2 hours later.

## Output shape

At the end of this skill you should have a design artifact with this structure:

```
# Design — <Problem Summary>

**Context:** <link back to the document review / problem statement>

## Constraints
- Fixed: ...
- Flexible: ...

## Options considered

### Option A: <name>
- What it does
- What it costs
- What it forecloses
- What it assumes

### Option B: <name>
...

## Recommendation

**Option <X>**, because:
- <reason tied to constraint>
- <reason tied to constraint>

## Not doing
- <rejected approach>: <why>
- <deferred extension>: <why>

## Open questions
- ...

## Next step
- <specific next step, typically: get client confirmation, or hand off to planning>
```

## Composition with other skills

- **Upstream:** This skill assumes the problem is already understood. If it isn't, pause and apply the SMB HD document review approach first.
- **Downstream:** Once a design is signed off, the analyst proceeds to planning and execution — handled by the domain-specific skill for the task.

## What NOT to do

- **Don't skip the constraints step.** A solution without cited constraints is an opinion.
- **Don't propose one option and call it a design.** Two options minimum.
- **Don't make the not-doing list fluffy.** Each item should name a real approach that was genuinely considered and rejected for a real reason.
- **Don't start executing before alignment.** Getting confirmation is the whole point.
