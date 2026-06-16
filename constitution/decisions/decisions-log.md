# Decisions Log — <Client>

> Chronological log of material decisions on this project. PFE-owned (Architect contributes for strategy/architecture decisions).
>
> Newest at the top. Format: `### YYYY-MM-DD — Title`

---

<!-- Template entry:

### YYYY-MM-DD — Title (one line)

**Decision:** <One sentence: what we decided>

**Context:** <Why this came up — what triggered the decision>

**Considered alternatives:**
- Option A — pros, cons
- Option B — pros, cons

**Why this choice:** <The reasoning>

**Implications:**
- <What changes downstream>
- <Any Constitution updates needed>

**Decided by:** <PFE / Architect / DM / Pod / Client>
**Linked artifacts:** <files, working/ docs, PRs>

---

Example:

### 2026-05-19 — Use Flow over Apex for Lead routing automation

**Decision:** Lead routing logic implemented as a Before-Save record-triggered flow on Lead, not as an Apex trigger.

**Context:** Client wanted Lead → Opportunity routing automated. Considered both Flow and Apex.

**Considered alternatives:**
- Apex trigger — more powerful, more performant; client team can't maintain
- Flow — declarative, client team familiar with it; performance acceptable for current volume
- Workflow Rule — legacy, not building new ones (per coding-standards)

**Why this choice:** Client maintenance capability > peak performance. Lead volume is well within Flow's performance envelope. Constitution standard prefers Flow when client owns long-term maintenance.

**Implications:**
- New flow: `Lead_BeforeSave_Routing`
- Updated `architecture/data-model.md` with the flow reference
- Trigger handler not created (no need)

**Decided by:** PFE + Architect
**Linked artifacts:** `working/specs/2026-05-19-lead-routing-spec.md`, PR #142
-->
