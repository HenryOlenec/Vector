# Security Decisions Log — <Client>

> Chronological log of material security-architecture decisions on this project. Architect-owned.
>
> Format: `### YYYY-MM-DD — Title` (newest at the top)
>
> Decisions about access patterns, exclusions, deviations from SMBHD defaults — anything a future Architect or PFE needs to know "why we did it this way."

---

<!-- Add decisions below, newest at top. Template:

### YYYY-MM-DD — Title

**Decision:** <One sentence: what we decided>

**Context:** <Why this came up — what triggered the decision>

**Considered alternatives:**
- Option A — pros, cons
- Option B — pros, cons

**Why this choice:** <The reasoning that led to the decision>

**Implications:**
- <What this means for build-time security>
- <What this means for perm set design>
- <Any client-side action needed>

**Linked artifacts:** <Constitution sections updated, files changed>

---

Example:

### 2026-05-19 — PHI fields require dedicated PHI_Access perm set, not inherited from Sales_*

**Decision:** Fields tagged as PHI get a dedicated `PHI_Access` perm set. Users with Sales access do NOT automatically get PHI field access.

**Context:** Client is healthcare-adjacent (Accounts can contain PHI). HIPAA audit at end of Q4 will require us to show explicit access grants for PHI fields.

**Considered alternatives:**
- Inherit from Sales_Account_Mgmt (current default) — fast, but audit-risky
- Separate PHI_Access perm set (chosen) — explicit, auditable, slower to roll out
- Encrypt at rest only (not access-controlled) — would still leak in reports

**Why this choice:** Audit trail + explicit access. Encryption doesn't substitute for access control.

**Implications:**
- Updated `access-matrix.md` — Account.PHI_* fields → PHI_Access (Edit + Read); Sales_* perm sets → no access
- New perm set: `PHI_Access`
- Assignment workflow: HR + Compliance jointly approve before user is added to PHI_Access group

**Linked artifacts:** `security/perm-sets.md`, `security/access-matrix.md`, `decisions/decisions-log.md` (project-wide)
-->
