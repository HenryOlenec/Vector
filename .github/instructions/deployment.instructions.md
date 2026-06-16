---
description: "Use when: deploying code, running sf project deploy, pushing metadata. CRITICAL: only deploy modified files, never the entire force-app folder."
---
# Deployment Standards

## Rule #1: Only Deploy Modified Files

```bash
# CORRECT — deploy specific files
sf project deploy start --source-dir force-app/main/default/classes/MyClass.cls --target-org smbhd

# CORRECT — deploy multiple specific files
sf project deploy start \
  --source-dir force-app/main/default/classes/MyClass.cls \
  --source-dir force-app/main/default/classes/MyClassTest.cls \
  --target-org smbhd
```

**NEVER do this:**
```bash
# WRONG — deploys everything
sf project deploy start --source-dir force-app/ --target-org smbhd

# WRONG — deploys entire manifest
sf project deploy start --manifest manifest/package.xml --target-org smbhd
```

## Target Org

Always use `--target-org smbhd` unless the user specifies a different org.

## Pre-Deployment Checklist

Before deploying, verify:

1. **Tests pass locally** — run relevant test classes
2. **No debug statements** — remove all `System.debug()` calls
3. **Only modified files** — double-check the `--source-dir` paths
4. **Correct org** — confirm `--target-org` is correct

## Running Tests with Deploy

When deploying Apex, run relevant tests:

```bash
sf project deploy start \
  --source-dir force-app/main/default/classes/MyClass.cls \
  --source-dir force-app/main/default/classes/MyClassTest.cls \
  --test-level RunSpecifiedTests \
  --tests MyClassTest \
  --target-org smbhd
```

## Validation-Only Deploy

To validate without committing changes:

```bash
sf project deploy start \
  --source-dir force-app/main/default/classes/MyClass.cls \
  --dry-run \
  --test-level RunSpecifiedTests \
  --tests MyClassTest \
  --target-org smbhd
```

## Retrieving Metadata

```bash
sf project retrieve start --source-dir force-app/main/default/objects/Account --target-org smbhd
```
