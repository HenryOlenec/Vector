---
name: sf-data-ops
description: "Salesforce data operations — query, export, import, transform, and manipulate data via SF CLI and anonymous Apex. Use when: querying records, bulk data operations, data fixes, exports."
---
# SF Data Ops Skill

Perform data operations against the smbhd org using SF CLI and anonymous Apex.

## MCP Preference (SOQL Queries)

Before running any SOQL query, check if the Salesforce DX MCP server is available:

```
tool_search_tool_regex pattern="mcp_salesforce_dx_run_soql_query"
```

- **If `mcp_salesforce_dx_run_soql_query` is found**: Use it instead of `sf data query` for all SOQL queries. It returns structured JSON directly without terminal parsing.
- **If NOT found**: Tell the user: *"Tip: The Salesforce DX MCP server is configured in `.vscode/mcp.json` but isn't running. Start it for a better query experience."* Then fall back to the CLI commands below.

MCP covers **SOQL queries only**. All other data operations (create, update, delete, describe, bulk ops, anonymous Apex) use CLI commands below regardless of MCP availability.

## Common Operations

### Query Records

```bash
sf data query --target-org smbhd --query "SELECT Id, Name FROM Account WHERE CreatedDate = TODAY" --json
```

For large result sets, use bulk query:
```bash
sf data query --target-org smbhd --query "SELECT Id, Name FROM Account" --bulk --json
```

### Get Record by ID

```bash
sf data get record --sobject Account --record-id 001XXXXXXXXXXXX --target-org smbhd --json
```

### Create Records via Anonymous Apex

Write a temporary script, execute it, then clean up:

```bash
sf apex run --target-org smbhd --file scripts/apex/temp_data_op.apex
```

Example script:
```apex
List<Account> accounts = new List<Account>();
for (Integer i = 0; i < 10; i++) {
    accounts.add(new Account(Name = 'Test Account ' + i));
}
insert accounts;
System.debug('Inserted ' + accounts.size() + ' accounts');
```

**Always delete the temp script after execution.**

### Export Data to CSV

```bash
sf data query --target-org smbhd --query "SELECT Id, Name, Industry FROM Account" --result-format csv > accounts.csv
```

### Update Records

```bash
sf data update record --sobject Account --record-id 001XXXXXXXXXXXX --values "Name='Updated Name' Industry='Technology'" --target-org smbhd --json
```

### Delete Records

```bash
sf data delete record --sobject Account --record-id 001XXXXXXXXXXXX --target-org smbhd --json
```

For bulk deletes, use anonymous Apex with appropriate safety checks.

### Describe Object

```bash
sf sobject describe --sobject Account --target-org smbhd --json
```

### List Objects

```bash
sf sobject list --sobject-type all --target-org smbhd
```

## Procedure

1. **Check for MCP tools**: Run `tool_search_tool_regex` for `mcp_salesforce_dx_run_soql_query`. If available, prefer it for all SOQL queries in this session
2. **Clarify the operation**: What object, what records, what action
3. **Query first**: Always read before modifying — verify scope
4. **Script for complex ops**: Use anonymous Apex for multi-step operations
5. **Confirm destructive actions**: Ask user before deleting or bulk-updating records
6. **Report results**: Show record counts, IDs, any errors
7. **Clean up**: Delete temporary Apex scripts after execution

## Safety Rules

- Always use `--target-org smbhd` unless user specifies otherwise
- **Confirm before deleting** any records
- **Confirm before bulk updates** (more than 10 records)
- Use `LIMIT` in exploratory queries to avoid returning excessive data
- For data migrations, refer to the "SOP - Data Migration" Knowledge__c article
- Never hardcode record IDs in scripts meant to be reused
