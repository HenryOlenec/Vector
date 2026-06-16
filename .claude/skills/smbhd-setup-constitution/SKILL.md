---
name: smbhd-setup-constitution
description: |
  Walk an SMBHD pod through filling out the Constitution for a new client engagement. Use when someone says "let's set up the constitution", "draft the constitution", "set up CLAUDE.md for this project", "initialize the constitution", "start the constitution interview", "fill in the constitution", or any variant where the team is starting a new SMBHD client project and needs to populate the `constitution/` folder from empty templates. Also trigger proactively when Claude notices the `constitution/` folder still contains angle-bracket prompts like `<2-3 sentences. What's their business?>` — that means the constitution hasn't been filled in yet. The skill is section-at-a-time guided — present a section, interview the team, write the filled file, move on.
---

# Setup the SMBHD Constitution

The Constitution is the canonical context for an SMBHD client engagement — what the client does, who the people are, what we're building, what conventions apply, what decisions we've made. Claude reads it at the start of every session.

This skill turns the empty templates in `constitution/` into a filled, useful Constitution. **Section by section, paired with the team. Not a one-shot AI draft.**

---

## When to use

- A new SMBHD client project where `constitution/` still has angle-bracket prompts unfilled
- An existing project where a section is empty or out of date and needs a refresh
- Anyone says: "let's set up the constitution", "init the constitution", "fill in CLAUDE.md context", "set up the project for Claude"

If you (Claude) notice the constitution is empty or stale and the user is about to do real work, surface the skill: *"Looks like the constitution hasn't been filled in yet. Want me to walk you through it?"*

---

## Hard rules

1. **Don't draft from thin air.** Every section is informed by what the team tells you, ideally with at least one team member present who knows the client. If no one knows the answer, write `<TBD — assigned to {name}, due {date}>` and move on. Never invent client facts.
2. **Section at a time.** Present the section's template + prompts, gather answers in conversation, write the filled file, confirm, move to next. Don't try to fill all 25 sections in one pass — it loses information and tires the team.
3. **Preserve the angle-bracket prompts in the template until they're answered.** Replace them with real content only when the team has provided the answer.
4. **KISS.** SMBHD style. Down-to-earth language, minimum needed to convey intent. Don't pad. If a section is one paragraph, leave it one paragraph.
5. **No PHI / no protected client data.** If the team tries to paste sensitive data, stop and ask whether the constitution is the right place — usually no.

---

## The 25 sections

The Constitution has six top-level folders. Each file inside is one section. Total: 25 files.

### `business/` (5 files) — *who the client is and what they want*

1. `overview.md` — what they do, org shape, history, what's changing
2. `objectives.md` — engagement goals, success criteria, what's out of scope
3. `personas.md` — user roles + day-in-the-life
4. `processes.md` — current-state + future-state business processes affected
5. `stakeholders.md` — names, roles, decision rights, contact preferences

### `architecture/` (5 files) — *what we're building, technically*

6. `data-model.md` — objects, key fields, relationships affected by this engagement
7. `integrations.md` — connected systems, data flows, auth approach
8. `coding-standards.md` — Apex/LWC conventions specific to this org
9. `ai-strategy.md` — how AI gets used inside this client's org and on our work for them
10. `build-completeness.md` — what "done" looks like for build deliverables in this project

### `conventions/` (6 files) — *how the team works on this project*

11. `naming.md` — API names, components, branches, files
12. `working-folders.md` — where things live in the project (and what's in the vault vs. SharePoint vs. the org)
13. `client-rituals.md` — meeting cadence, status report shape, how the client is updated
14. `voice.md` — how we write user-facing copy + client comms for this engagement
15. `do-not-touch.md` — metadata, processes, integrations we will NOT modify (firewall list)
16. `glossary.md` — client-specific terms, acronyms, product names

### `decisions/` (2 files) — *decisions made and questions open*

17. `decisions-log.md` — append-only log of decisions made during the project
18. `open-questions.md` — questions awaiting client / Architect answer

### `security/` (5 files) — *who gets to do what in this org*

19. `roles.md` — Salesforce Role hierarchy approach for this engagement
20. `perm-sets.md` — Permission Sets we'll create/modify, and what each grants
21. `perm-set-groups.md` — PSGs and which perm sets compose them
22. `access-matrix.md` — who gets which PSG, with rationale
23. `decisions.md` — security-specific decisions (sharing model, FLS choices)

### `docs/` (2 files) — *runtime and release documentation*

24. `deliverables-index.md` — table of build deliverables with status + link
25. `runbook.md` — operational runbook (deploys, sandbox refreshes, common ops)

(There's also `docs/release-notes/YYYY-MM-DD-deployment-name.md` as a template for individual release notes — leave it alone; new file per release.)

---

## Suggested sequencing

The Constitution doesn't have to be filled in numeric order. Recommended sequence — what a real pod would do:

**Day 1 of the project (1-2 hours, whole pod):**
- `business/overview.md`
- `business/objectives.md`
- `business/stakeholders.md`
- `conventions/glossary.md`
- `conventions/client-rituals.md`

**Day 2-3 (Architect-led, ~1 hour):**
- `business/personas.md`
- `business/processes.md`
- `architecture/data-model.md`
- `architecture/integrations.md`
- `conventions/do-not-touch.md`

**As architecture lands (rolling, ~30 min per session):**
- `architecture/coding-standards.md`
- `architecture/ai-strategy.md`
- `architecture/build-completeness.md`
- `conventions/naming.md`
- `conventions/working-folders.md`
- `conventions/voice.md`

**Before any user-permission work (~1 hour):**
- `security/roles.md`
- `security/perm-sets.md`
- `security/perm-set-groups.md`
- `security/access-matrix.md`
- `security/decisions.md`

**Continuous (touched every session):**
- `decisions/decisions-log.md`
- `decisions/open-questions.md`

**Before first deploy:**
- `docs/runbook.md`
- `docs/deliverables-index.md`

You don't need to fill all 25 in one session. Run the skill multiple times.

---

## The interview pattern (per section)

For each section the team picks:

1. **Read the template aloud** — Claude opens the file (e.g. `constitution/business/overview.md`) and reads the angle-bracket prompts.
2. **Anchor with two questions:**
   - "Who in the room knows this best?"
   - "Can we answer this from what we already have, or do we need to ask the client?"
3. **Interview** — Claude asks one prompt at a time, captures the answer in conversation, paraphrases for confirmation. Don't accept a vague answer — ask the follow-up.
4. **Draft** — Claude writes the filled markdown, preserving the section structure of the template. Strips out the angle-bracket prompts only for the parts answered. Leaves `<TBD — {who} / {when}>` for parts the team can't answer now.
5. **Read back** — Claude shows the filled draft to the team, asks for sign-off or edits.
6. **Write the file** — Replace the template content in `constitution/{section}.md` with the drafted version.
7. **Move on** — "Section done. Next up: {next section}, or stop here?"

The skill is **interruptible at any point.** Team can pause and resume next session.

---

## Quality bar

A filled section is good when:

- Real names, not placeholders ("Tommy at ConferenceDirect", not "the client sponsor")
- Specific, not generic ("Quote-to-Cash redesign for the Group Sales line of business", not "a Salesforce engagement")
- KISS — short prose or scannable lists, no bureaucratic bloat
- Linkable — `[[wiki links]]` to other constitution sections, project files, or external docs
- Acknowledges what's unknown — `<TBD — assigned to {name}>` is fine and expected for early sections

A filled section is **bad** when:

- It's full of corporate filler ("leverage", "synergy", "robust solution", "going forward")
- Claude invented a fact the team didn't provide
- It contradicts another section (Claude should catch this and flag)
- It pads a one-paragraph answer into three paragraphs

---

## When you finish (per section)

- Commit the file with a message like `constitution: business/overview.md`
- If the team agreed on something that should also live in `decisions/decisions-log.md`, append an entry there
- Ask whether to continue to the next section or stop

## When you finish (the whole constitution)

- Verify no angle-bracket prompts remain across `constitution/**` — `grep -r '^<.*>$' constitution/` should return nothing
- Surface any `<TBD>` markers as a list — these are this project's open items
- Update `CLAUDE.md` if anything in the workflow needs to point at a specific filled file (e.g., "the personas live in `constitution/business/personas.md`" — but only if a session would benefit from the direct pointer)
- Commit with `constitution: initial fill complete`

---

## Resuming a partial constitution

If you arrive at a project where some sections are filled and some still have angle-bracket prompts:

1. `grep -rl '^<.*>$' constitution/` — list files still containing prompts
2. Surface that list to the team: "These sections are still unfilled: {list}. Pick one to work on now?"
3. Run the interview pattern on the chosen section.

This is the normal mode — most pods will fill the constitution over a week or two, not in one sitting.
