---
applyTo: "**/*.cls"
description: "Apex class coding standards — bulk safety, naming, testing, error handling, FLS/CRUD patterns."
---
# Apex Standards

## Naming

- Classes: `PascalCase` — `AccountService`, `InvoiceLineItemHelper`
- Test classes: append `Test` — `AccountServiceTest`
- Methods: `camelCase` — `getActiveAccounts()`, `calculateTotal()`
- Constants: `UPPER_SNAKE_CASE` — `MAX_RETRY_COUNT`
- Variables: `camelCase` — `accountList`, `totalAmount`

## Bulk Safety

- **Never** put SOQL or DML inside loops.
- Collect IDs/records in collections, then query/DML once.
- Design every method to handle 200+ records.
- Use `Database.insert(records, false)` when partial success is acceptable.

## SOQL & DML

- Use `USER_MODE` for all queries unless system access is explicitly required, then use `SYSTEM_MODE`.
- **Never** use `WITH SECURITY_ENFORCED` — it is the legacy approach.
- Always filter queries — no unbounded `SELECT ... FROM Object__c`.
- Use bind variables, never string concatenation for query values.

## Error Handling

- Use `ExceptionService` from SMBHD Utils for all try/catch blocks:
  ```apex
  try {
      // risky operation
  } catch (Exception ex) {
      ExceptionService service = new ExceptionService(ex, 'Context Description');
      service.setRecord(recordId); // optional: link to a record
      throw service.captureAndRelayException();
  }
  ```
- Never swallow exceptions silently.
- Never use bare `System.debug()` for error logging.

## Trigger Handler Pattern

- All triggers must delegate to a handler class extending `TriggerHandler`.
- One trigger per object. See `triggers.instructions.md`.
- Handler methods: `beforeInsert()`, `afterInsert()`, `beforeUpdate()`, `afterUpdate()`, `beforeDelete()`, `afterDelete()`, `afterUndelete()`.

## Testing

- **Bulk test**: Insert/update 200 records in every test class.
- **Factory classes**: Use `TestDataFactory` or similar — never hardcode test data inline repeatedly.
- **Negative tests**: At least one per test class — test invalid input, missing permissions, boundary conditions.
- **Data isolation**: Use `@TestSetup` or create data in-test. Never depend on org data.
- **Assertions**: Every test method must have at least one `Assert.areEqual()`, `Assert.isTrue()`, or `Assert.fail()`. Prefer `Assert` class over legacy `System.assert()`.
- **Permission tests**: Test with `System.runAs()` for different profiles/permission sets when relevant.

## Governor Limits Awareness

- Avoid recursive triggers — use static flags or `TriggerHandler.bypass()`.
- Be mindful of CPU time in complex loops — consider async (`Queueable`, `Batch`) for heavy processing.
- Use `Limits` class to monitor consumption in complex operations.

## Debug Statements

- **Remove all `System.debug()` before committing.** They consume CPU time, expose data, and count against governor limits.

## Frameworks

- **SchemaManager**: Use for picklist values, field describes, object icons.
- **LookupService**: Use for record lookup operations.
- **ExceptionService**: Use for all error handling (requires Nebula Logger).
