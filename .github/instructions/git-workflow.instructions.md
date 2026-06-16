---
description: "Use when: creating branches, writing commit messages, submitting PRs, or merging code. Covers branching strategy, commit conventions, and PR workflow."
---
# Git Workflow Standards

## Branch Naming

Format: `{type}/WI-{id}-{short-description}`

| Type | Use When |
|------|----------|
| `feature/` | New functionality or enhancement |
| `bugfix/` | Fixing a defect |
| `hotfix/` | Urgent production fix |
| `refactor/` | Code cleanup with no behavior change |

**Examples:**
```
feature/WI-1042-invoice-line-editor
bugfix/WI-987-null-check-account-trigger
hotfix/WI-1100-fix-payment-callout
refactor/WI-1050-extract-billing-service
```

**Rules:**
- Always reference the Work Item ID when one exists
- Use lowercase kebab-case for the description
- Keep descriptions short (3-5 words max)
- Branch from `main` unless otherwise specified

## Commit Messages

Format: `WI-{id}: {imperative description}`

**Examples:**
```
WI-1042: Add invoice line editor component
WI-1042: Handle bulk insert for line items
WI-987: Add null check before account query
```

**For commits without a Work Item** (rare — tooling, config, docs):
```
chore: Update eslint config
docs: Add deployment instructions
```

**Rules:**
- Start with the Work Item ID when one exists
- Use imperative mood ("Add", "Fix", "Update" — not "Added", "Fixes")
- Keep the first line under 72 characters
- No period at the end
- One logical change per commit — don't bundle unrelated changes

## PR Workflow

```
main (protected)
  └── feature/WI-1042-invoice-line-editor (your branch)
        ├── commit: WI-1042: Add invoice line editor component
        ├── commit: WI-1042: Add test class with bulk coverage
        └── PR → main (squash merge)
```

### Before Creating a PR

1. Pull latest `main` and rebase your branch:
   ```bash
   git checkout main
   git pull
   git checkout feature/WI-1042-invoice-line-editor
   git rebase main
   ```
2. Run the PR Review Checklist (see `copilot-instructions.md` or use the `sf-code-review` skill)
3. Remove all `System.debug()` statements
4. Verify tests pass locally

### PR Title Format

Same as commit format: `WI-{id}: {description}`

Example: `WI-1042: Add invoice line editor component`

### Squash Merge

When merging, use **squash merge** so `main` has one clean commit per Work Item. The squash commit message should follow the PR title format.

## Do NOT

- Commit directly to `main`
- Force push to shared branches
- Leave merge conflicts unresolved
- Create branches without a Work Item reference (unless it's a chore/docs change)
- Include generated files, `.sfdx/`, `node_modules/`, or IDE settings in commits
