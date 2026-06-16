# Release Notes — <Deployment Name>

**Date:** YYYY-MM-DD
**Sprint:** <Sprint number / name>
**Deployed by:** <PFE / DM>
**Deploy plan:** <link to deploy plan>

> One file per production deployment. Analyst maintains. Keeps an audit trail of what landed in prod + when.

---

## What changed

### Apex / Code

- <Class / trigger / LWC name> — <one-line description>

### Configuration

- <Object.Field, Flow name, Perm Set name> — <description>

### Data

- <Migration / backfill / cleanup> — <volume, scope>

---

## Why it changed

<Brief — business reason / link to Work Item / link to decision in `decisions/decisions-log.md`>

---

## Pre-deploy verification

| Check | Result |
|---|---|
| Tests pass locally | ✓ |
| Test coverage | <%> |
| Validation deploy passed | ✓ |
| Architect review (if applicable) | ✓ |

---

## Post-deploy verification

| Check | Result | Verified by |
|---|---|---|
| <Smoke test 1> | ✓ | <person> |
| <Smoke test 2> | ✓ | <person> |
| User confirmed | ✓ | <client contact> |

---

## Rollback plan (if needed)

<Steps to roll back this deploy if something breaks. Captured before deploy, not after.>

---

## Issues / follow-ups

- <Anything that surfaced during or after deploy that needs follow-up>
