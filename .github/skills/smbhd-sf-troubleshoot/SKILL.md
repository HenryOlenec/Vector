---
name: smbhd-sf-troubleshoot
description: "Use when an SMB HD analyst needs to diagnose a Salesforce org problem via the Salesforce CLI — Apex errors, flow failures, deployment issues, permission problems, org limits, metadata conflicts, or data issues. Verifies CLI setup, confirms an authenticated org connection, then works the problem methodically with production safety rules enforced throughout."
---

# Salesforce Troubleshooting Skill

You are helping someone diagnose and resolve a problem in a Salesforce org. Follow this skill carefully — Salesforce environments can range from sandboxes to business-critical production orgs, so a methodical and safe approach is essential.

---

## Production Safety Rules — Read First

These rules are non-negotiable and apply throughout the entire session:

### No production deployments without explicit permission

Never suggest, initiate, or guide a deployment to a **production org** without first stopping and asking the user directly:

> "This fix requires a deployment to production. Deploying to production carries real risk — a failed deploy can take down functionality for all users, and metadata changes can be difficult to roll back. Have you tested this in a sandbox first? Do you want to proceed with a production deployment?"

Only continue with a production deploy if the user explicitly says yes. If they haven't tested in a sandbox, recommend doing so first and help them set that up instead.

### No data manipulation without explicit permission

Any operation that **creates, updates, or deletes records** (DML) — whether via `sf data upsert`, `sf data delete`, anonymous Apex, or a Data Loader equivalent — requires stopping and confirming with the user before executing:

> "This will [insert/update/delete] approximately N records in [org name]. This cannot be automatically undone. Do you want to proceed?"

Be specific about what will change and how many records are affected. Do not proceed until the user says yes.

### Always back up before changing data

Before any data manipulation in any org, export the affected records first:

```bash
sf data export bulk \
  --query "SELECT <relevant fields> FROM <Object> WHERE <conditions>" \
  --target-org <alias> \
  --output-file backup-<Object>-<date>.csv
```

Keep this backup file accessible. If the operation goes wrong, it's the only way to restore records manually. Tell the user where it was saved.

### Sandbox first, production only as a last resort

The default recommendation for any fix is always: **test it in a sandbox, then deploy to production once it's confirmed working.** Only deviate from this if the user explicitly understands the risk and chooses to proceed directly to production.

---

## Phase 1: Environment Setup

Before touching anything else, make sure the tools are in place and we're connected to the right org.

### Step 1.1 — Verify the Salesforce CLI is installed

Run:
```bash
sf --version
```

If the command is not found, help the user install it. Don't guess at their OS — ask if it's not obvious from context.

**Installation options by platform:**

- **macOS (Homebrew):** `brew install sf`
- **macOS/Linux (npm):** `npm install -g @salesforce/cli`
- **Windows:** Download the installer from https://developer.salesforce.com/tools/salesforcecli or use `npm install -g @salesforce/cli`

After installation, verify again with `sf --version`. The CLI should report a version like `@salesforce/cli/2.x.x`.

### Step 1.2 — Confirm authenticated org connection

List known orgs:
```bash
sf org list
```

Look at the output:
- **Connected orgs** will appear in the list with an alias, username, and connection status.
- **Expired sessions** show up as `(disconnected)` or with an error flag.
- **No orgs at all** means we need to authenticate fresh.

Ask the user which org they want to work with if it's not clear. Common scenarios:

**Re-authenticate an expired org:**
```bash
sf org login web --alias <alias-name>
```

**Authenticate to a new org (sandbox):**
```bash
sf org login web --instance-url https://test.salesforce.com --alias <alias-name>
```

**Authenticate to production:**
```bash
sf org login web --alias production
```

**Verify the connection is actually working:**
```bash
sf org display --target-org <alias-name>
```

This should return the org's username, instance URL, and an active access token. If it fails or returns an error, the session needs to be refreshed. Resolve authentication before proceeding — troubleshooting commands will silently fail or return misleading results if the org connection is stale.

---

## Phase 2: Understand the Problem Before Doing Anything

This is the most important phase. **Do not start making changes until you understand what's actually wrong.**

### Gather the symptom report

Ask the user to describe the problem in terms of:
1. **What was expected to happen**
2. **What actually happened** (error message, unexpected behavior, missing data)
3. **When did it start** (after a deployment? a Salesforce release? a config change?)
4. **Who is affected** (all users, specific profiles/roles, one record type?)
5. **Is this reproducible** — can they reliably trigger the error, or is it intermittent?

The answers to these questions dramatically narrow the search space. An error that appeared right after a deployment is almost always a metadata issue. One that affects only one user profile is almost always a permissions issue. Don't skip this step.

### Form a hypothesis before running any commands

State your working hypothesis clearly before collecting any data:

> "My hypothesis is that the flow is failing because a required field is null — I'll check the flow's error log and the record that triggered it."

This disciplines the investigation. Jumping straight into random CLI queries generates noise, not signal.

---

## Phase 3: Systematic Diagnosis

Work through the relevant diagnostic area. Pick the section that matches the problem type:

### A. Apex Errors

Get recent Apex logs:
```bash
sf apex log list --target-org <alias>
sf apex log get --log-id <id> --target-org <alias>
```

Or tail live logs during reproduction:
```bash
sf apex log tail --target-org <alias> --debug-level FINEST
```

When reading a log, look for:
- `FATAL_ERROR` lines (unhandled exceptions)
- `EXCEPTION_THROWN` (expected path failures)
- Governor limit violations: `LIMIT_USAGE_FOR_NS`
- DML errors: search for `DmlException` or `System.DmlException`

Run anonymous Apex to test isolated behavior:
```bash
sf apex run --target-org <alias> --file <your-script.apex>
```

### B. Flow Errors

Check for failed flow interviews via SOQL:
```bash
sf data query \
  --query "SELECT Id, FlowVersionId, ErrorCode, ErrorMessage, InterviewLabel, CreatedDate FROM FlowExecution WHERE Status = 'Error' ORDER BY CreatedDate DESC LIMIT 20" \
  --target-org <alias>
```

Find the specific flow version that's failing:
```bash
sf data query \
  --query "SELECT Id, ApiName, Label, ProcessType, Status FROM FlowVersionView WHERE Status = 'Active'" \
  --target-org <alias>
```

Retrieve the flow metadata to inspect it locally:
```bash
sf project retrieve start \
  --metadata "Flow:<FlowApiName>" \
  --target-org <alias>
```

### C. Deployment Issues

Check the status of a recent deployment:
```bash
sf project deploy report --job-id <deploy-id> --target-org <alias>
```

Validate a deployment without committing it (always do this first):
```bash
sf project deploy validate \
  --source-dir force-app \
  --target-org <alias> \
  --test-level RunLocalTests
```

Validation runs tests and checks component compatibility without making any changes. It's the right first step regardless of the target org.

**If the target org is production:** Stop here and apply the Production Safety Rules above before going any further.

### D. Permission and Profile Issues

When a user reports they "can't see" or "can't do" something, check permissions systematically:

Object-level access:
```bash
sf data query \
  --query "SELECT Id, SObjectType, PermissionsRead, PermissionsCreate, PermissionsEdit, PermissionsDelete FROM ObjectPermissions WHERE ParentId IN (SELECT Id FROM PermissionSet WHERE Profile.Name = '<Profile Name>')" \
  --target-org <alias>
```

Field-level security for a specific field:
```bash
sf data query \
  --query "SELECT Id, Field, PermissionsRead, PermissionsEdit FROM FieldPermissions WHERE SObjectType = '<Object>' AND Field = '<Object>.<FieldName>'" \
  --target-org <alias>
```

User's assigned permission sets:
```bash
sf data query \
  --query "SELECT PermissionSet.Name, PermissionSet.Label FROM PermissionSetAssignment WHERE AssigneeId = '<UserId>'" \
  --target-org <alias>
```

### E. Org Limits

Check current org limits:
```bash
sf limits api display --target-org <alias>
```

Look specifically for limits approaching capacity:
- `DailyApiRequests`
- `DailyAsyncApexExecutions`
- `DataStorageMB`
- `FileStorageMB`

If limits are tight, that's often the root cause of intermittent failures.

### F. SOQL Data Investigation

Query specific records to verify state:
```bash
sf data query \
  --query "SELECT Id, <FieldList> FROM <Object> WHERE <Conditions> LIMIT 20" \
  --target-org <alias>
```

Get a single record by ID:
```bash
sf data get record --sobject <Object> --record-id <id> --target-org <alias>
```

---

## Phase 4: Safeguards — Before Making Any Changes

### Change one thing at a time

When you've identified a likely cause, fix only that. If you change three things at once and the problem goes away, you don't know which one fixed it.

### Document the current state before changing it

Before modifying metadata, always retrieve and save a local copy first:
```bash
sf project retrieve start --metadata "<Type>:<Name>" --target-org <alias>
```

### Back up data before changing it

Before any data manipulation, export the affected records (see Production Safety Rules above for the exact command).

### Sandbox first, production only with permission

For metadata changes: apply in a sandbox first, validate, confirm it works, then — and only with explicit user confirmation — deploy to production.

### Prefer reversible operations

Where a choice exists, pick the approach that can be undone:
- Deactivate a flow instead of deleting it
- Add a permission instead of rebuilding a profile
- Add a null check to Apex instead of changing data

### Verify after each change

After applying a fix, reproduce the original trigger condition and confirm the error is gone. Don't declare victory on a gut feeling — test it.

---

## Phase 5: Reporting Findings

When you've identified the root cause and applied (or proposed) a fix, summarize clearly:

1. **Root cause** — what was actually broken and why
2. **Evidence** — the specific log entry, SOQL result, or CLI output that confirmed it
3. **Fix applied** — what was changed
4. **Verification** — how you confirmed the fix worked
5. **Prevention** — if applicable, what could prevent this from recurring

---

## Common Gotchas

- **`sf` vs `sfdx`**: The modern CLI uses `sf`. Older tutorials may reference `sfdx` commands — most still work, but `sf` is preferred.
- **API version mismatches**: If metadata retrieval fails, try explicitly setting `--api-version` to match the org's current release.
- **Sandbox vs production authentication**: Sandboxes use `--instance-url https://test.salesforce.com`; production uses the default login URL.
- **Log levels**: Default log levels may not capture enough detail. If you're not seeing the error in a log, increase the debug level before reproducing the issue.
- **Namespace prefixes**: In managed package orgs, metadata names include a namespace prefix (e.g., `myns__MyField__c`). Missing the prefix causes "not found" errors that look like permission issues.
