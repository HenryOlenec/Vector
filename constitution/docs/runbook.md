# Runbook — <Client>

> Recurring operational procedures specific to this engagement. Analyst-owned. Refined from AI-drafted runbooks in `working/runbooks/`.
>
> What goes here: stuff the pod does repeatedly that requires specific steps. What doesn't go here: one-off tasks, general SMBHD procedures (those live in firm-wide [[Processes/]]).

---

## Recurring operations

### <Operation name — e.g., "Weekly data quality check">

**Frequency:** <Weekly / Monthly / On-demand>
**Owner:** <Role — Analyst, PFE, DM>
**Estimated time:** <X min>

**Why we do this:** <Brief — what problem it prevents / what value it provides>

**Steps:**
1. <Step 1>
2. <Step 2>
3. <Step 3>

**What to watch for:**
- <Anomaly 1 — what it looks like + what to do>
- <Anomaly 2>

**Cross-references:**
- <Related Constitution sections>
- <Related working/ docs>

---

### <Next operation>

Repeat the pattern above.

---

## Incident response

If something goes wrong:

| Symptom | First check | Escalation |
|---|---|---|
| <e.g., Integration sync failed> | Logs in Nebula Logger | Architect via standup |
| <e.g., Mass record update needed> | [[Architect Flagging Convention]] | Architect approval before action |
| <Other> | <First steps> | <Who> |

---

## On-call / support handoffs

If this is a Support pod engagement or has ongoing support:

| Day/window | Coverage | Handoff method |
|---|---|---|
| <Mon-Fri 9-5 ET> | <Pod> | <Slack channel> |
| <After hours> | <On-call rotation> | <PagerDuty / phone> |

---

## Maintenance windows

Known recurring windows when changes can/can't happen:

- <e.g., Client maintenance window: First Sunday of each month, 2-6am ET. Major changes scheduled here.>
- <e.g., Client freezes: 1 week before quarter-end. No prod deploys.>

---

## Update cadence

Analyst refines this doc as runbook entries surface. New recurring operations land here when they're recognized as recurring (after 2-3 instances of the same task).
