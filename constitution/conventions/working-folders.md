# Working-Folder Conventions — <Client>

> Where AI-generated working content lives in the project repo. Some is committed; some is scratch. Both have homes so they don't end up in the repo root or scattered across random places.

---

## The principle

AI produces lots of intermediate content — specs, notes, analysis output, diagrams, scratch experiments. Without a convention:

- Files land in the repo root or wherever the session opened
- Git status fills with untracked noise
- Reviewers can't tell which AI output is "real work" vs. scratch
- Useful AI output gets lost in noise; useless AI output gets accidentally committed

So we define **committed working folders** (where AI puts content that's worth keeping) and **scratch folders** (`.gitignored`, where temp content lives).

---

## Standard folder layout

```
<project-root>/
├── CLAUDE.md                    # Constitution entry point
├── constitution/                # full Constitution (per [[Constitution Structure]])
├── force-app/                   # SF metadata
├── manifest/                    # package.xml
├── working/                     # COMMITTED working content
│   ├── specs/                   # drafts of requirements / spec docs that may become formal
│   ├── notes/                   # investigation notes, meeting prep, decision context
│   ├── analysis/                # SOQL queries + results worth keeping; ad-hoc reports
│   ├── diagrams/                # mermaid / PNG / draw.io diagrams from sessions
│   ├── migration-scripts/       # one-off scripts (data migration, cleanup) — documented + kept for audit
│   ├── runbooks/                # operational runbooks generated from AI sessions
│   └── transcripts/             # client call transcripts (when permission to retain)
└── .aiscratch/                  # GIT-IGNORED — scratch experiments, throw-away outputs
    ├── code-drafts/             # half-written code Claude generated that didn't ship
    ├── failed-attempts/         # approaches that didn't work; kept locally for retry context
    ├── temp-data/               # quick-pull data for one-off analysis
    └── conversation-logs/       # raw session exports if you want to keep them locally
```

---

## What goes where

### `working/specs/` — committed

Drafts of requirements documents, specs, design briefs that are being reviewed. Once formalized, they often get promoted into the project's deliverables area (or the Discovery readback) and the working/specs copy becomes the historical version.

**Examples:**
- `2026-05-19-discovery-readback-draft.md`
- `2026-06-02-lead-routing-spec-v2.md`
- `feature-X-requirements.md`

### `working/notes/` — committed

Investigation notes, meeting prep talking points, AI-summarized session notes. Things you might reference next week.

**Examples:**
- `2026-05-19-architect-conversation-on-FX-conversion.md`
- `client-onboarding-prep-talking-points.md`
- `troubleshooting-CD-flow-error.md`

### `working/analysis/` — committed

SOQL queries that produced meaningful results, ad-hoc analytical outputs. Anything you might re-run to verify state or share with the team.

**Examples:**
- `2026-05-19-unused-fields-on-Account.md` (contains SOQL + the analysis result)
- `migration-source-data-shape.md`

### `working/diagrams/` — committed

Mermaid diagrams, draw.io exports, screenshots with annotations. Visual artifacts produced during sessions.

**Examples:**
- `current-state-lead-process.mmd` (mermaid)
- `future-state-data-model.drawio`
- `integration-architecture.png`

### `working/migration-scripts/` — committed

One-off scripts (Apex, SOQL, JS) for data migration, cleanup, backfills. Kept for audit trail even after they've been run.

**Examples:**
- `2026-05-19-account-status-backfill.apex`
- `dedupe-contacts-by-email.sql`

### `working/runbooks/` — committed

Generated operational runbooks. Often refined from AI drafts into team-shareable docs.

**Examples:**
- `prod-deployment-runbook.md`
- `data-migration-recap-template.md`

### `working/transcripts/` — committed (with client permission)

Client call transcripts. Capture only with explicit client permission. Store with the date + meeting context.

**Examples:**
- `2026-05-19-discovery-session-1.md`

### `.aiscratch/` — GIT-IGNORED

Everything that's experimental, throw-away, or local-only. AI is encouraged to put quick experiments here without polluting `working/`.

Sub-folders are optional — use them if it helps you find things. Examples:
- `.aiscratch/code-drafts/` — code generated mid-session that didn't ship
- `.aiscratch/failed-attempts/` — approaches that didn't work
- `.aiscratch/temp-data/` — one-off CSV pulls for analysis
- `.aiscratch/conversation-logs/` — raw session exports

---

## `.gitignore` entries

Add to the project's `.gitignore`:

```gitignore
# AI scratch / local working content (per [[constitution/conventions/working-folders]])
.aiscratch/
*.aiscratch
**/*.tmp.md
**/*.scratch.md

# Don't accidentally commit common AI-tool junk
.claude/cache/
.cursor-tutor/
```

The `*.aiscratch` and `*.scratch.md` patterns catch files that AI marks as scratch via filename even if they end up outside `.aiscratch/`.

---

## Naming conventions

Within `working/` folders:

- **Dated when relevant:** `YYYY-MM-DD-topic.md` (e.g., `2026-05-19-discovery-readback-draft.md`)
- **Versioned when iterating:** `topic-v2.md`, `topic-v3.md`
- **Descriptive:** the filename should tell a future reader what's inside without opening it
- **Lowercase, hyphens** (not underscores or spaces)

---

## How Claude is expected to use this

When Claude generates content during a session:

1. **First decision: scratch or working?**
   - "Is this potentially useful to a future session, peer review, or audit?" → `working/<category>/`
   - "This is just to test an idea / quick output / probably won't be referenced again" → `.aiscratch/`

2. **Second decision: which sub-folder?**
   - Use the most specific category that fits. If unsure, ask the PFE.

3. **Naming:** date + descriptive title, lowercase-with-hyphens.

4. **At session end:** if Claude generated >5 files in `.aiscratch/`, suggest cleanup or graduation:
   - Promote anything that turned out useful to `working/`
   - Delete or archive obvious clutter

5. **Promotion path** (when a working file becomes "real"):
   - `working/specs/draft.md` → reviewed → moved to the project's deliverables area OR formalized in the Constitution's `business/` or `architecture/` folder
   - `working/runbooks/draft.md` → refined → moved to `constitution/docs/runbook.md` (Analyst-owned, per [[Constitution Structure]])
   - `working/migration-scripts/script.apex` → kept in working/ for audit (don't move)

---

## When something graduates to the Constitution

- A `working/specs/` doc that becomes a confirmed requirement → captured in `constitution/decisions/decisions-log.md` (with a link to the working doc for the historical version)
- A `working/diagrams/` future-state diagram → embedded into `constitution/business/processes.md`
- A `working/notes/` architect conversation that resulted in an architectural decision → captured in `constitution/architecture/` (decisions log entry + relevant file)

The Constitution is the *source of truth*; `working/` is the *workshop*.

---

## What NOT to do

- Don't dump AI output in the repo root
- Don't commit `.aiscratch/` content
- Don't keep files in `working/` that are clearly throw-away — move them to `.aiscratch/` or delete
- Don't conflate `working/` and the Constitution — Constitution is the curated truth, `working/` is in-progress
- Don't forget to update `.gitignore` if you add a new scratch convention

---

## Project-specific overrides

<!-- E.g., this client requires all transcripts to be encrypted or deleted within 30 days — capture that here -->
