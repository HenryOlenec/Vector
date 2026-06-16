---
description: "Use when: writing Apex, LWC, triggers, or Aura components. Contains org-level patterns, API quirks, known Salesforce issues, workarounds, and conventions discovered during development."
---
# Org Conventions & Gotchas

Update this file when you discover a quirk, workaround, or pattern specific to this org or Salesforce platform.

---

## Frameworks

- **TriggerHandler**: All triggers must use the `TriggerHandler` base class from SMBHD Utils. Create a `Trigger_Setting__mdt` record with `Trigger_Handler__c` matching the handler class name and `Active__c = true` to enable it. Uncheck `Active__c` to disable without code changes.
- **ExceptionService**: Wrap risky operations in try/catch and use `ExceptionService` to log and transform exceptions:
  ```apex
  try {
      someMethod();
  } catch (Exception ex) {
      ExceptionService service = new ExceptionService(ex, 'Operation Title');
      service.setRecord(recordId);
      throw service.captureAndRelayException();
  }
  ```
- **LookupService**: Use for all record lookup components. Respects sharing by default; set `bypassSharing=true` for system-mode queries.
- **SchemaManager**: Use for field/object introspection, picklist retrieval, and icon lookup. Provides `PicklistEntry` and `Field` wrapper classes.

## Query & DML Patterns

- Always use `USER_MODE` for queries unless explicitly needing system access, then use `SYSTEM_MODE`.
- Never use `WITH SECURITY_ENFORCED` — it is the legacy approach.
- Never put SOQL or DML inside loops.
- Use `Database.insert(records, false)` for partial success when appropriate.

## LWC Conventions

- Combobox dropdown positioning differs between LWS and non-LWS orgs. If dropdown appears off-screen, use `dropdownAlignment='right'` or check for `overflow: hidden` on parent containers.
- The SMBHD Utils `c-utils` module provides: `deepClone()`, `classSet()`, `reduceErrors()`, `timeout()`, `normalizeBoolean()`, `isRecordId()`.
- Use `c-messages` component to display formatted API errors in LWC forms.

## Utility Central

- Reference repo only — never deploy the entire folder.
- Always check for a standalone canonical repo before copying from Utility Central.
- Domains with standalone repos: Line-Item-Editor, Record-Sync-Framework, Experience-Components, SMBHD Utils (Flow components).

## Deployment

- Always deploy only modified files. Never deploy `force-app/` or `manifest/package.xml`.
- Use `--target-org smbhd` unless specifically targeting another org.

## Knowledge__c Contribution

When a discovery is worth sharing with the whole team (not just persisting in local memory), create a `Knowledge__c` record in the smbhd org. Key fields:

| Field | Type | Notes |
|-------|------|-------|
| `Name` | String(80) | Descriptive title |
| `Summary__c` | String(255) | One-line summary |
| `Description__c` | Rich Text | Full details, use HTML tags |
| `Type__c` | Picklist | `Best Practice`, `SOP`, `Jump Start`, `Other`, `Prompt Template` |
| `Status__c` | Picklist | Always `Draft` for new articles |
| `Keywords__c` | String(255) | Comma-separated search terms |

Always query first to avoid duplicates. See the Knowledge Base section in `copilot-instructions.md` for full procedure.

## Known Issues

- **FeedItem.Body is NOT filterable in SOQL** — `Body` is a long text area. Cannot use `WHERE Body LIKE '...'`. Use SOSL (`FIND ... RETURNING FeedItem(...)`) in anonymous Apex, or query by `ParentId`/`CreatedById` without Body filter.
- **FeedComment.CommentBody IS filterable** — unlike FeedItem.Body, `CommentBody` supports `LIKE` in WHERE clauses.
- **SOSL syntax differs between CLI and Apex** — `sf data search` requires `FIND {search term}` with curly braces. Apex SOSL requires `FIND 'search term'` with single quotes.
- **`sf org display user` does not return displayName** — only returns `id`, `username`, `alias`, `profileName`. To get the user's display name, follow up with `SELECT Name, FirstName, LastName FROM User WHERE Id = '{userId}'`.

---
