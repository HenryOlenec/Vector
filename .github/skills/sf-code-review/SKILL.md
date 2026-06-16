---
name: sf-code-review
description: "Review Salesforce code for quality and standards compliance. Use when: reviewing a PR, auditing code quality, checking for common issues before deployment."
---
# SF Code Review Skill

Perform a structured review of Salesforce code against SMBHD standards and the PR Review Checklist.

## MCP Preference (Code Analysis)

Before performing static analysis, check if the Salesforce DX MCP server is available:

```
tool_search_tool_regex pattern="mcp_salesforce_dx_run_code_analyzer|mcp_salesforce_dx_scan_apex"
```

- **If code analysis MCP tools are found**: Use `run_code_analyzer` for static analysis and `scan_apex_class_for_antipatterns` for performance review as part of step 3 (Additional Checks). These supplement — not replace — the manual checklist review.
- **If NOT found**: Tell the user: *"Tip: The Salesforce DX MCP server is configured in `.vscode/mcp.json` but isn't running. Start it to enable automated code analysis."* Then proceed with manual review only.

## Procedure

### 1. Gather Files to Review

Identify the files to review. If not specified, check git for changed files:

```bash
git diff --name-only main
```

Read each file.

### 2. Run Checklist

Evaluate each item from the PR Review Checklist:

| # | Check | What to Look For |
|---|-------|-----------------|
| 1 | **Acceptance criteria** | Does the code address the stated requirement? |
| 2 | **Meaningful tests** | Tests cover core logic paths, not just coverage. Bulk (200), negative, permission tests present |
| 3 | **Shared logic impact** | Changes to shared classes/triggers — could this break other features? |
| 4 | **Readability** | Clear variable/method names, minimal complexity, "why" comments for non-obvious logic |
| 5 | **Architecture compliance** | Uses existing frameworks (TriggerHandler, ExceptionService, LookupService). No reinventing the wheel |
| 6 | **Bulk safety** | No SOQL/DML in loops. Handles 200+ records. Proper collection usage |
| 7 | **Error handling** | ExceptionService used. No silent catch blocks. User-friendly error messages |
| 8 | **FLS/CRUD** | USER_MODE for queries. No SECURITY_ENFORCED. SYSTEM_MODE only where justified |
| 9 | **Side effects** | Could this unintentionally fire flows, triggers, or integrations? |
| 10 | **Debug removal** | No `System.debug()` statements remaining |

### 3. Additional Checks

- **Hardcoded IDs**: Flag any hardcoded record IDs or org-specific values
- **Naming conventions**: PascalCase classes, camelCase methods/variables, UPPER_SNAKE constants
- **Governor limits**: Identify potential CPU, heap, SOQL limit risks
- **Test data factory**: Tests using factory classes, not inline record creation
- **API version**: Meta XMLs using `64.0`

### 4. Report Findings

Output a structured review with:

**Summary**: Overall pass/fail with key concerns

**Findings by severity**:
- **Blockers**: Must fix before merge (security, bulk safety, missing tests)
- **Warnings**: Should fix (naming, readability, minor pattern violations)
- **Suggestions**: Nice to have (refactoring opportunities, performance improvements)

For each finding, include:
- File and line number
- What the issue is
- How to fix it (with code example if helpful)

### 5. Knowledge Contribution

If the review reveals a pattern or gotcha worth documenting for the team, create or update a `Knowledge__c` record in the smbhd org. See the Knowledge Base section in `copilot-instructions.md` for procedure.
