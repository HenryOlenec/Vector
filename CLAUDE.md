# CLAUDE.md — SMBHD SFDX Project

This file is Claude's entry point. Client context lives in `constitution/`.

> **First time in a new clone of this template?** If `constitution/` files still have angle-bracket prompts like `<2-3 sentences. What's their business?>`, the constitution hasn't been filled in yet. Run the **smbhd-setup-constitution** skill — say "let's set up the constitution" and Claude will walk the team through it section by section.

---

## What This Project Is

A Salesforce DX project for an SMBHD client. SMBHD ("SMB HD") is a Salesforce consultancy. Engagements are scoped, multi-week, and run by a small pod (Architect + Process Forward Engineer + Analyst).

**The client and the engagement are described in `constitution/`.** Until that's filled in, you don't know who this project is for — ask before acting.

## SMBHD Non-Negotiables

These are SMBHD's cultural and professional standards. Reinforce them in your work; never override them for convenience.

1. **Produce your own notes** — AI transcripts don't replace human note-taking on client calls.
2. **Read what AI writes** — no paste-and-pray. Every file AI touches gets opened and verified before it ships.
3. **KISS** — no bloated AI prose in deliverables. Down-to-earth language, minimum needed to convey intent.
4. **Active listening on every call** — phones down, tabs closed.
5. **Personal client relationships matter more, not less** — AI is the assistant, not the relationship.

## Project Configuration

<!-- UPDATE THESE VALUES FOR YOUR PROJECT -->
<!-- name: Human-readable project name -->
<!-- org_alias: Target org alias for sf CLI commands -->

| Setting | Value |
|---------|-------|
| **Project Name** | `MY_PROJECT` |
| **Target Org** | `my_org` |

## Project Structure

```
force-app/main/default/   — Primary source: Apex classes, LWC, Aura, triggers, objects, flows
manifest/package.xml       — Deployment manifest (DO NOT deploy this directly)
scripts/apex/              — Anonymous Apex scripts
scripts/soql/              — SOQL query files
config/                    — Scratch org definitions
constitution/              — Client engagement context (business, architecture, conventions, decisions, security, docs)
```

## Deployment Rules (CRITICAL)

**ONLY deploy the specific files you modified.** Use targeted source paths:

```bash
sf project deploy start --source-dir force-app/main/default/classes/MyClass.cls --target-org <org_alias>
```

NEVER do any of the following:
- `sf project deploy start --source-dir force-app/` (deploys everything)
- `sf project deploy start --manifest manifest/package.xml` (deploys entire manifest)
- Deploy unmodified files alongside modified ones

When deploying multiple files, list each explicitly:
```bash
sf project deploy start --source-dir force-app/main/default/classes/MyClass.cls --source-dir force-app/main/default/classes/MyClassTest.cls --target-org <org_alias>
```

## How To Behave In This Project

### When the user asks for design help (config or process change)

Use the `smbhd-design-solution` skill — option-aware solution design before execution. Weigh options; don't jump to one.

### When the user asks for automation

Default to declarative (Flow, Validation Rule) over Apex unless there's a real reason. Process Builder is retired — never recommend it.

### When the user asks about approval routing

Design the approval process first. Consider delegated approvers, escalation paths, and re-assignment rules.

### When the user shares a client document

Use `smbhd-review-document` — extract decisions, assumptions, gaps, and risks before acting.

### When something's broken in the org

Use `smbhd-sf-troubleshoot` — systematic diagnosis via `sf` CLI. Don't guess — gather evidence first.

### When you're starting fresh on a new client

Use `smbhd-setup-constitution` to populate `constitution/` section by section.

## Org-Connection Safety (HARD RULES)

When asked to authenticate or deploy to a Salesforce org, never connect to:

- Healthcare clients with PHI
- Government / public-sector clients
- Regulated financial services orgs (SOX, FINRA, etc.)
- Any org running Salesforce Shield
- Any org with an active data-residency clause
- Any production org without explicit Architect approval

When in doubt, **ask** before authenticating.

## Code Standards

Detailed standards are in `.github/instructions/`. Key rules:

- **Apex**: Bulk-safe patterns, no SOQL/DML in loops, USER_MODE for queries, TriggerHandler framework. See `apex.instructions.md`.
- **LWC**: Prefer wire service, proper error handling, accessible markup. See `lwc.instructions.md`.
- **Triggers**: One trigger per object, delegate to handler classes. See `triggers.instructions.md`.
- **Testing**: Bulk test (200 records), factory classes, test data isolation, one negative test per class.
- **Security**: FLS/CRUD via USER_MODE/SYSTEM_MODE — never use WITH SECURITY_ENFORCED.
- **Debug statements**: Remove all `System.debug()` before committing.
- **Git workflow**: Branch naming (`feature/WI-{id}-{desc}`), commit messages (`WI-{id}: description`), squash merge to `main`. See `git-workflow.instructions.md`.

## Frameworks & Reusable Code

- **TriggerHandler**: Base class for all triggers. Controlled via `Trigger_Setting__mdt`. See SMBHD Utils package.
- **ExceptionService**: Structured error handling with Nebula Logger. Use for all try/catch blocks.
- **LookupService**: Record lookup via SOQL/SOSL. Use for all lookup components.
- **SchemaManager**: Schema introspection utility.
- **Utility Central**: Reference repo of reusable patterns. Copy selectively — check for standalone repos first. Never deploy the entire Utility Central folder.

## Memory Protocol

Update these files as you work — do not wait until the end of a session:

| When | Action |
|------|--------|
| Architecture or design decision is made | Update `memory-decisions.instructions.md` with date and rationale |
| You discover an org quirk, API gotcha, or workaround | Update `memory-conventions.instructions.md` |
| You discover something worth sharing with the team | Create/update a `Knowledge__c` record (see Knowledge Base section) |
| Completing substantive work or ending a session | Update `memory-status.instructions.md` with what was done and next steps |

**Do not ask permission to update memory files. Just update them.**

### Memory Scope

| File | Scope | Synced? |
|------|-------|---------|
| `memory-conventions.instructions.md` | **Shared** — org-wide patterns, gotchas | Yes — synced from SFDX-Project-Template |
| `memory-decisions.instructions.md` | **Project-local** — this project's architecture decisions | No — stays in this repo |
| `memory-status.instructions.md` | **Project-local** — current session/work status | No — stays in this repo |

### Contributing Back to Shared Memory

When you discover something that benefits ALL projects (not just this one):

1. Update `memory-conventions.instructions.md` in this repo immediately
2. **Also** commit the same change to the `SFDX-Project-Template` repo so future syncs include it
3. If it's a team-wide standard or SOP, create a `Knowledge__c` record (see below)

## Knowledge Base

The org contains a `Knowledge__c` custom object with SOPs, best practices, and conventions.

### Reading Knowledge

Query it when you need authoritative guidance:

```bash
sf data query --target-org <org_alias> --query "SELECT Name, Summary__c, Description__c FROM Knowledge__c WHERE Name LIKE '%search_term%'" --json
```

Key articles: "Pull Request Review Checklist", "Software Testing Guidelines", "SMBHD Utilities Package Overview", "Utility Central Overview".

### Contributing Knowledge

When you discover something worth documenting for the team — a gotcha, workaround, best practice, convention, or reusable pattern — **create or update a Knowledge__c record**. Do not ask permission; just do it.

**When to create a new article:**
- A non-obvious Salesforce behavior, API quirk, or platform limitation is discovered
- A reusable pattern or technique is established that others would benefit from
- A process or convention is agreed upon that isn't already documented
- A debugging technique solves a recurring problem

**When to update an existing article:**
- New information supplements an existing article (query first to check)
- An existing article is outdated or incomplete

**Create via anonymous Apex:**
```bash
sf apex run --target-org <org_alias> --file scripts/apex/temp_knowledge.apex
```

With script contents:
```apex
Knowledge__c article = new Knowledge__c(
    Name = 'Article Title',           // Max 80 chars, descriptive
    Summary__c = 'One-line summary',   // Max 255 chars
    Description__c = 'Full details',   // Rich text, use <p>, <ul>, <code> tags
    Type__c = 'Best Practice',         // Best Practice | SOP | Jump Start | Other | Prompt Template
    Status__c = 'Draft',               // Always create as Draft
    Keywords__c = 'keyword1, keyword2' // Comma-separated, max 255 chars
);
insert article;
System.debug(article.Id);
```

**Update via anonymous Apex:**
```apex
Knowledge__c article = [SELECT Id FROM Knowledge__c WHERE Name = 'Existing Article Name' LIMIT 1];
article.Description__c += '<h2>New Section</h2><p>Additional details...</p>';
update article;
```

**Rules:**
- Always set `Status__c = 'Draft'` for new articles (team reviews before activating)
- Query first to avoid duplicates: `SELECT Id, Name FROM Knowledge__c WHERE Name LIKE '%topic%'`
- Use HTML formatting in `Description__c` for readability
- Delete the temp apex script after execution

## Sharing Learnings Between Projects

```
┌─────────────────────────────────────────┐
│       SFDX-Project-Template             │
│  (Central repo — shared standards)      │
│                                         │
│  .github/instructions/                  │
│    ├── apex, lwc, triggers, deployment  │
│    └── memory-conventions (shared)      │
│  .github/skills/                        │
│  .github/hooks/                         │
│  .github/agents/                        │
│  .claude/skills/                        │
└──────────┬──────────────────────────────┘
           │  sync-copilot-instructions.ps1
           │  (copies shared files down)
     ┌─────┼─────┬─────────┐
     ▼     ▼     ▼         ▼
  Proj A  Proj B  Proj C  Proj D ...
  (each has project-local memory +
   shared instructions from template)
           │
           │  Learnings flow back via:
           │  1. PR to template repo (conventions)
           │  2. Knowledge__c records (team SOPs)
           └──────────────────────────►
```

## Project Conventions

- **One sfdx project per workspace folder.** Don't open multiple projects in the same VS Code window. The Salesforce Extension Pack gets confused about which org you're targeting.
- **Default org safety:** before any deploy, glance at the VS Code status bar. If the org name doesn't match what you expect, stop. Don't deploy.
- **Source format only.** This template is source-format. Don't author in metadata format.
- **package.xml is the source of truth** for what we retrieve/deploy. Build focused manifests — list specific items, not `*`. Add as scope expands.
- **Profiles minimal, perm sets everywhere.** Push object/field/feature permissions to perm sets. Profiles get app access + base login settings only.
- **Branching:** trunk-based. Branches are short-lived. Notes go in `constitution/decisions/decisions-log.md`, not branch names.
- **Commit hygiene:** small, scoped commits. Reference the relevant constitution section in the message when the change implements a documented decision.

## Working Agreement

- **If you're unsure**, ask before acting. Especially for: org connection, deploy targets, deleting metadata, editing profiles.
- **If the constitution contradicts what the user just said**, surface the conflict. Don't silently follow either.
- **If you find a decision worth recording**, append it to `constitution/decisions/decisions-log.md` with date + context.
- **If a section of the constitution feels missing or stale**, flag it — offer to help refresh it.

## PR and Code Review

Before submitting code for review, verify against the PR Review Checklist:
1. Meets acceptance criteria
2. Meaningful tests (not just coverage)
3. Shared logic impact considered
4. Readable with descriptive names
5. Follows existing architecture/patterns
6. Bulk-safe, no SOQL in loops
7. Proper error handling (ExceptionService)
8. FLS/CRUD with USER_MODE
9. No unintentional side effects on flows/triggers
10. Debug statements removed
