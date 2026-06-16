---
name: sf-deploy
description: "Deploy modified Salesforce metadata to target org. Use when: deploying, pushing changes, validating metadata against an org, or running post-deploy tests."
---
# SF Deploy Skill

Deploy only files that were created or modified during this session. Never deploy the entire `force-app/` folder or `package.xml`.

## MCP Preference (Deploy & Retrieve)

Before running deploy or retrieve commands, check if the Salesforce DX MCP server is available:

```
tool_search_tool_regex pattern="mcp_salesforce_dx_deploy_metadata|mcp_salesforce_dx_retrieve_metadata"
```

- **If MCP deploy/retrieve tools are found**: Use them instead of `sf project deploy start` / `sf project retrieve start`. All guards and safety rules below still apply — MCP does not bypass them.
- **If NOT found**: Tell the user: *"Tip: The Salesforce DX MCP server is configured in `.vscode/mcp.json` but isn't running. Start it for streamlined deployments."* Then fall back to the CLI commands below.

## Procedure

### 1. Identify Session Files

Only deploy files you created or edited in this conversation. Do NOT use git to discover files. If you are unsure which files were modified, ask the user to confirm the list.

### 2. Validate Files Exist

Confirm each file path exists in the workspace before deploying.

### 3. Confirm Target Org

Check the user's default org:

```bash
sf config get target-org --json
```

Then inspect the org to determine if it is a production org:

```bash
sf org display --json
```

Look at `isSandbox` and `instanceUrl` in the response:
- If `isSandbox` is `false`, this is a **production org**. **Ask the user to confirm** before proceeding: *"Your default org ({alias}) is a production org. Are you sure you want to deploy?"*
- If `isSandbox` is `true`, proceed without extra confirmation.

If the user specifies a different `--target-org`, use that instead and repeat the production check.

### 4. Build Deploy Command

Construct the `sf project deploy start` command with one `--source-dir` flag per file:

```bash
sf project deploy start \
  --source-dir force-app/main/default/classes/MyClass.cls \
  --source-dir force-app/main/default/classes/MyClass.cls-meta.xml
```

**Include meta XML files** for Apex classes and triggers (`*.cls-meta.xml`, `*.trigger-meta.xml`).

### 5. Include Tests (for Apex)

If deploying Apex classes, identify and include test classes:

```bash
sf project deploy start \
  --source-dir force-app/main/default/classes/MyClass.cls \
  --source-dir force-app/main/default/classes/MyClassTest.cls \
  --test-level RunSpecifiedTests \
  --tests MyClassTest
```

### 6. Validation-Only Option

If the user requests a dry run or validation:

```bash
sf project deploy start \
  --source-dir <paths> \
  --dry-run \
  --test-level RunSpecifiedTests \
  --tests <TestClass>
```

### 7. Report Results

After deployment, report:
- Target org alias and whether it is sandbox or production
- Success/failure status
- Any component errors with file paths and line numbers
- Test results if tests were run

## Guards

- **BLOCK** if `--source-dir` is `force-app/` or any top-level folder without specific subdirectory
- **BLOCK** if `--manifest` flag is used
- **BLOCK** deploying files not created or modified in this session
- **WARN** if deploying more than 10 files — ask user to confirm
- **CONFIRM** before deploying to a production org
