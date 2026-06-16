---
name: sf-work-items
description: "Work Item reference — schema, relationships, query patterns, and test scenario generation for Work_Item__c in the SMBHD devhub. Use when: retrieving WI details, checking budget/hours, finding related items or team members, generating test scenarios or requirements, or any query involving Work_Item__c and related objects."
---
# SF Work Items Skill

Reference knowledge for querying and understanding `Work_Item__c` records and related objects in the SMBHD devhub org.

## Target Org

**Always use `--target-org smbhd`** for Work Item queries regardless of which project workspace is open. `Work_Item__c` lives in the SMBHD devhub org, not in individual project orgs.

## MCP Preference

Before running SOQL queries, check if the Salesforce DX MCP server is available:

```
tool_search_tool_regex pattern="mcp_salesforce_dx_run_soql_query"
```

- **If found**: Use `mcp_salesforce_dx_run_soql_query` for all SOQL queries below (structured JSON, no terminal parsing).
- **If NOT found**: Tell the user: *"Tip: The Salesforce DX MCP server is configured in `.vscode/mcp.json` but isn't running. Start it for a better query experience."* Then use `sf data query --target-org smbhd --query "..." --json`.

## Parsing Work Item References

Accept flexible formats from the user:
- `WI-01042`, `WI-1042`, `01042`, `1042`
- Natural language: "work on 1042", "what's the budget for WI-01042"

The `Name` field is an auto-number formatted as `WI-{0000000}`. If a query returns no results, retry with leading zeros (e.g., `1042` → `WI-01042`, `123` → `WI-00123`).

---

## Schema Reference

### Work_Item__c (Core Object)

| Category | Key Fields | Type | Notes |
|----------|------------|------|-------|
| **Identity** | `Name` | AutoNumber (`WI-{0000000}`) | Read-only |
| **Description** | `Brief_Description__c` | Text | Short title |
| | `Description__c` | Rich Text (HTML) | Detailed instructions |
| | `Success_Criteria__c` | Text | Definition of done |
| **Status** | `Status__c` | Picklist | See Status Values below |
| | `Priority__c` | Picklist | 1 - High, 2 - Med, 3 - Low, Critical - Production Issue |
| | `Overdue__c` | Formula | Calculated from Deadline |
| **Classification** | `Work_Type__c` | Picklist | Configuration, Data Migration/Updates, Development, Documentation, Integration, Meeting, Other |
| | `Salesforce_Product__c` | Picklist | Sales Cloud, Service Cloud, Field Service, Platform, Development, Pardot/Account Engagement, Marketing Cloud, Experience Cloud, Agentforce, Digital Engagement, Integration, Tableau, 3rd Party App, Other |
| | `Flow__c` | Checkbox | Whether work includes a Flow |
| **Dates** | `Target_Date__c` | Date | Internal completion target |
| | `Deadline__c` | Date | Client-facing due date |
| | `Date_Completed__c` | Date | When work was completed |
| **Hours/Budget** | `Estimated_Hours__c` | Number (18,2) | Budgeted hours |
| | `Logged_Hours__c` | Rollup | Sum of time entries (auto-calculated) |
| | `Hours_Remaining__c` | Formula | `Estimated_Hours__c - Logged_Hours__c` |
| **Relationships** | `Account__c` | Lookup → Account | Client |
| | `Requirement__c` | Lookup → `Requirement__c` | Parent requirement (Account must match) |
| | `Project__c` | Lookup → `apollo__Project__c` | Project/engagement |
| | `Parent_Work_Item__c` | Self-Lookup | For sub-tasks |
| | `Case__c` | Lookup → Case | Linked support case |
| **Ownership** | `OwnerId` | User | Assigned developer |
| | `QA_Analyst__c` | User | QA reviewer |
| **Record Types** | `RecordTypeId` | RecordType | Work (General), Bug, Investigation, Add-on Work, Request / New Scope |
| **Bug Fields** | `Problem__c`, `RCA__c`, `Steps_to_Reproduce__c`, `Solution_Class__c` | Text | Bug/investigation-specific |
| **Tracking** | `Iteration_Count__c`, `Bug_Iteration_Count__c`, `Age_In_Current_Status__c` | Number | Rework/age metrics |
| **Forecasting** | `First_Forecast_Date__c`, `Last_Forecast_Date__c` | Date | Forecast participation tracking |

#### Status Values

| Active Statuses | Terminal Statuses |
|----------------|-------------------|
| New | Closed |
| Ready For Work | Cancelled |
| In Progress | |
| Internally Blocked | |
| Externally Blocked | |
| Ready for Internal Review | |
| Pending QA Fix | |
| UAT | |
| Deployment | |
| Final Client Approval | |

### Related Objects

#### Requirement__c
Parent grouping for Work Items. One Requirement → many Work Items.

| Field | Type | Notes |
|-------|------|-------|
| `Name` | Text | Requirement name |
| `Account__c` | Lookup → Account | Lookup filter: WI's Account must match |

#### apollo__Project__c (Projects/Engagements)

| Field | Type | Notes |
|-------|------|-------|
| `Name` | Text | Project name |
| `apollo__Account__c` | Lookup → Account | Client |
| `apollo__Project_Budget__c` | Currency | Total budget |
| `apollo__Service_Budget__c` | Currency | Service budget |
| `apollo__Logged_Hours__c` | Rollup | Total hours logged to project |
| `apollo__Budget_Remaining__c` | Formula | Budget minus logged hours |
| `apollo__Status__c` | Picklist | Open, Build, UAT, Deployment, Discovery & Design, Initiation |

#### apollo__Time_Entry__c (Time Logs)

| Field | Type | Notes |
|-------|------|-------|
| `apollo__Date__c` | Date | Entry date |
| `apollo__DurationInHours__c` | Number | Total hours |
| `apollo__Billable_Hours__c` | Number | Billable portion |
| `apollo__Non_Billable__c` | Checkbox | Non-billable flag |
| `apollo__Resource__c` | Lookup → `apollo__Resource__c` | Team member |
| `apollo__Project__c` | Lookup → `apollo__Project__c` | Project |
| `Work_Item__c` | Lookup → `Work_Item__c` | Linked Work Item |
| `apollo__Notes__c` | Long Text | Entry notes (cannot filter in WHERE — query all, filter in-memory) |

#### apollo__Resource__c (Team Members)

| Field | Type | Notes |
|-------|------|-------|
| `Name` | Text | Resource name |
| `apollo__User__c` | Lookup → User | Salesforce User link |
| `apollo__Active__c` | Checkbox | Currently active |
| `apollo__Target_Allocation__c` | Number | Daily hours target |
| `Weekly_Allocation_Target__c` | Formula | Daily × 5 |

#### Work_Forecast__c (Planned Work)

| Field | Type | Notes |
|-------|------|-------|
| `Resource__c` | MasterDetail → `apollo__Resource__c` | Assigned resource |
| `Work_Item__c` | Lookup → `Work_Item__c` | Forecasted WI |
| `Project__c` | Lookup → `apollo__Project__c` | Project |
| `Start_Date__c`, `End_Date__c` | Date | Forecast window |
| `Total_Effort_Hours__c` | **Formula** | **Use this for effort comparisons** (normalizes Hours/day vs Hours/week) |
| `Status__c` | Picklist | Pending, Blocked, Complete, Complete (Waiting for QA), Deferred Completion, Cancelled |
| `Non_Billable__c` | Checkbox | Non-billable flag |

### Relationship Map

```
Account
  └── Requirement__c (Account__c)
        └── Work_Item__c (Requirement__c, Account__c)
              ├── apollo__Time_Entry__c (Work_Item__c) ── time logged
              ├── Work_Forecast__c (Work_Item__c) ── planned effort
              └── Work_Item__c (Parent_Work_Item__c) ── sub-tasks
  └── apollo__Project__c (apollo__Account__c)
        ├── Work_Item__c (Project__c)
        ├── apollo__Time_Entry__c (apollo__Project__c)
        └── Work_Forecast__c (Project__c)

User
  └── apollo__Resource__c (apollo__User__c) ── team member profile
        ├── apollo__Time_Entry__c (apollo__Resource__c)
        └── Work_Forecast__c (Resource__c)
```

---

## Common Query Patterns

### Retrieve a Work Item

```sql
SELECT Id, Name, Brief_Description__c, Description__c, Success_Criteria__c,
       Status__c, Priority__c, Work_Type__c, Salesforce_Product__c,
       Estimated_Hours__c, Logged_Hours__c, Hours_Remaining__c,
       Target_Date__c, Deadline__c, Flow__c,
       Requirement__r.Name, Project__r.Name, Account__r.Name,
       Owner.Name, RecordType.Name
FROM Work_Item__c
WHERE Name = 'WI-{number}'
```

### Check Budget / Hours

```sql
SELECT Name, Brief_Description__c, Estimated_Hours__c, Logged_Hours__c,
       Hours_Remaining__c, Status__c, Owner.Name, Project__r.Name
FROM Work_Item__c
WHERE Name = 'WI-{number}'
```

To get time entry breakdown for a WI:

```sql
SELECT apollo__Date__c, apollo__DurationInHours__c, apollo__Billable_Hours__c,
       apollo__Resource__r.Name, apollo__Notes__c
FROM apollo__Time_Entry__c
WHERE Work_Item__c = '{work_item_id}'
ORDER BY apollo__Date__c DESC
```

### Find Related Work Items

By same Requirement:
```sql
SELECT Name, Brief_Description__c, Status__c, Owner.Name,
       Estimated_Hours__c, Logged_Hours__c
FROM Work_Item__c
WHERE Requirement__c = '{requirement_id}'
  AND Id != '{current_wi_id}'
ORDER BY Name
```

By same Project:
```sql
SELECT Name, Brief_Description__c, Status__c, Owner.Name, Priority__c
FROM Work_Item__c
WHERE Project__c = '{project_id}'
  AND Status__c NOT IN ('Closed', 'Cancelled')
ORDER BY Priority__c, Name
```

Child Work Items:
```sql
SELECT Name, Brief_Description__c, Status__c, Owner.Name
FROM Work_Item__c
WHERE Parent_Work_Item__c = '{parent_wi_id}'
ORDER BY Name
```

### Find Team Members on a Work Stream

People working on the same Requirement:
```sql
SELECT Owner.Name, COUNT(Id) wiCount
FROM Work_Item__c
WHERE Requirement__c = '{requirement_id}'
  AND Status__c NOT IN ('Closed', 'Cancelled')
GROUP BY Owner.Name
```

People logging time to the same Project:
```sql
SELECT apollo__Resource__r.Name, SUM(apollo__DurationInHours__c) totalHours
FROM apollo__Time_Entry__c
WHERE apollo__Project__c = '{project_id}'
  AND apollo__Date__c >= LAST_N_DAYS:30
GROUP BY apollo__Resource__r.Name
ORDER BY apollo__Resource__r.Name
```

### Project Budget Overview

```sql
SELECT Name, apollo__Project_Budget__c, apollo__Logged_Hours__c,
       apollo__Budget_Remaining__c, apollo__Status__c
FROM apollo__Project__c
WHERE Id = '{project_id}'
```

### Overdue Work Items (for a project or requirement)

```sql
SELECT Name, Brief_Description__c, Status__c, Owner.Name,
       Deadline__c, Estimated_Hours__c, Logged_Hours__c
FROM Work_Item__c
WHERE Project__c = '{project_id}'
  AND Status__c NOT IN ('Closed', 'Cancelled')
  AND Deadline__c < TODAY
ORDER BY Deadline__c ASC
```

### Over-Budget Work Items

```sql
SELECT Name, Brief_Description__c, Status__c, Owner.Name,
       Estimated_Hours__c, Logged_Hours__c, Hours_Remaining__c
FROM Work_Item__c
WHERE Project__c = '{project_id}'
  AND Status__c NOT IN ('Closed', 'Cancelled')
  AND Hours_Remaining__c < 0
ORDER BY Hours_Remaining__c ASC
```

### Forecast Data for a Work Item

```sql
SELECT Resource__r.Name, Start_Date__c, End_Date__c,
       Total_Effort_Hours__c, Status__c, Non_Billable__c
FROM Work_Forecast__c
WHERE Work_Item__c = '{work_item_id}'
ORDER BY Start_Date__c
```

---

## Test Scenario Generation

When asked to generate test scenarios or requirements from a Work Item:

1. **Query the WI** to get `Description__c` and `Success_Criteria__c`
2. **Extract requirements** from:
   - HTML content in `Description__c` (parse `<li>`, `<ol>`, `<h2>` structures)
   - Success criteria text
   - `Work_Type__c` and `Salesforce_Product__c` for domain context
   - `Flow__c` flag — if true, include flow-specific test scenarios
3. **Generate test scenarios** covering:
   - **Positive tests**: Each requirement/criterion as a happy-path scenario
   - **Negative tests**: Invalid inputs, missing required fields, boundary conditions
   - **Bulk tests**: 200-record scenarios for any Apex/trigger work
   - **Permission tests**: Different user profiles if FLS/CRUD is relevant
   - **Integration tests**: If `Work_Type__c` = 'Integration', include callout mocking scenarios
   - **Flow tests**: If `Flow__c` = true, include flow entry/exit criteria, fault paths

Output format:

```
## Test Scenarios for WI-{number}: {Brief_Description__c}

### Positive Scenarios
| # | Scenario | Expected Result |
|---|----------|-----------------|
| 1 | ... | ... |

### Negative Scenarios
| # | Scenario | Expected Result |
|---|----------|-----------------|
| 1 | ... | ... |

### Bulk / Performance Scenarios
| # | Scenario | Expected Result |
|---|----------|-----------------|
| 1 | ... | ... |
```

---

## Query Safety Rules

These rules prevent common failures when running SOQL via `sf data query` in PowerShell:

1. **No `>` in WHERE clauses** — PowerShell interprets `>` as output redirection. Use inverse logic (e.g., `Hours_Remaining__c < 0` instead of `Logged_Hours__c > Estimated_Hours__c`)
2. **No formula/rollup fields in GROUP BY** — Fields like `Hours_Remaining__c`, `Weekly_Allocation_Target__c` cannot be grouped. Query separately and join in-memory
3. **LIMIT large result sets** — Use `LIMIT 50` for detail queries to avoid excessive output
4. **Long text fields cannot be filtered** — `apollo__Notes__c`, `Description__c` cannot use `LIKE` or `!= null` in WHERE. Query all and filter in-memory
5. **Use `Total_Effort_Hours__c` for forecast effort** — Not raw `Effort__c`. The formula normalizes between Hours/day and Hours/week types
6. **`LastModifiedDate` needs datetime format** — Use `2026-04-06T00:00:00Z`, not just `2026-04-06`
7. **Auto-number Name padding** — Always try with leading zeros if first query returns empty (e.g., `WI-01042`)
