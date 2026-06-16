# Coding Standards — <Client>

> Firm-wide baseline standards Claude applies to every artifact it generates on this project. Override here only when the client/project has a specific deviation (capture the override + reason). Most projects should leave this file alone.
>
> **AI verification expectation:** every generated artifact gets checked against the relevant section below before commit. PFE verifies; Claude must self-check when prompted.

---

## Apex

### Naming

| Element | Pattern | Example |
|---|---|---|
| Class | `PascalCase` | `AccountService`, `InvoiceLineItemHelper` |
| Test class | append `Test` | `AccountServiceTest` |
| Method | `camelCase` | `getActiveAccounts()`, `calculateTotal()` |
| Constant | `UPPER_SNAKE_CASE` | `MAX_RETRY_COUNT` |
| Variable | `camelCase` | `accountList`, `totalAmount` |

### Bulk safety

- **Never** SOQL or DML inside loops
- Collect IDs/records into collections, then query/DML once
- Every method designed to handle 200+ records
- `Database.insert(records, false)` when partial success is acceptable

### SOQL & DML

- Use `USER_MODE` for queries unless system access is explicitly required — then use `SYSTEM_MODE`
- **Never** use `WITH SECURITY_ENFORCED` — legacy approach
- Always filter — no unbounded `SELECT ... FROM Object__c`
- Bind variables, never string concatenation for query values

### Error handling

Use `ExceptionService` from SMBHD Utils for all try/catch:

```apex
try {
    // risky operation
} catch (Exception ex) {
    ExceptionService service = new ExceptionService(ex, 'Context Description');
    service.setRecord(recordId); // optional: link to a record
    throw service.captureAndRelayException();
}
```

- Never swallow exceptions silently
- Never use bare `System.debug()` for error logging

### Trigger handler pattern

- One trigger per object
- Handler extends `TriggerHandler` from SMBHD Utils
- Handler methods: `beforeInsert()`, `afterInsert()`, `beforeUpdate()`, `afterUpdate()`, `beforeDelete()`, `afterDelete()`, `afterUndelete()`
- Each handler has a corresponding `Trigger_Setting__mdt` record (`Trigger_Handler__c`, `Active__c`)
- Recursion control via `TriggerHandler.bypass()`, `clearBypass()`, `isBypassed()`

```apex
trigger AccountTrigger on Account (
    before insert, before update, before delete,
    after insert, after update, after delete, after undelete
) {
    new AccountTriggerHandler().run();
}
```

**Don't:**
- SOQL/DML directly in the trigger body
- Multiple triggers on the same object
- Business logic directly in handler methods — delegate to service classes
- `System.debug()` in triggers

### Apex frameworks (SMBHD Utils)

- `SchemaManager` — picklist values, field describes, object icons
- `LookupService` — record lookup operations
- `ExceptionService` — error handling (requires Nebula Logger)

### Governor limits

- Avoid recursive triggers — static flags or `TriggerHandler.bypass()`
- Watch CPU time in complex loops — async (`Queueable`, `Batch`) for heavy processing
- `Limits` class to monitor consumption

### Debug statements

**Remove all `System.debug()` before committing.** Consumes CPU, exposes data, counts against governor limits.

---

## LWC

### Naming

| Element | Pattern | Example |
|---|---|---|
| Folder + file name | `camelCase` | `invoiceLineEditor`, `accountSearch` |
| HTML attributes | `kebab-case` | `data-record-id`, `onvalue-change` |
| JS properties | `camelCase` | `recordId`, `isLoading` |
| Constants | `UPPER_SNAKE_CASE` | `MAX_RESULTS` |

### Data access

Prefer wire (`@wire`) over imperative for reactive data. Always handle wire errors:

```javascript
@wire(getRecords, { accountId: '$recordId' })
wiredRecords({ data, error }) {
    if (data) {
        this.records = data;
    } else if (error) {
        this.error = reduceErrors(error);
    }
}
```

Use imperative only when you need to control timing (after user action).

### Error handling

- Use `reduceErrors()` from `c/utils` to normalize error shapes
- Display errors via `c-messages` component
- Never silently swallow errors in `.catch()` blocks

### SMBHD Utils components

Available from the SMBHD Utils package:

- `c/utils` — `deepClone()`, `classSet()`, `reduceErrors()`, `timeout()`, `normalizeBoolean()`, `isRecordId()`
- `c-messages` — Formatted error/success/warning messages
- `c-lookup` — Record lookup component (uses LookupService)
- `c-datatable` — Enhanced datatable with inline editing

### Accessibility

- Semantic HTML (`<h1>`-`<h6>`, `<section>`, `<nav>`, `<button>`)
- All `<img>` tags have `alt`
- Interactive elements keyboard-navigable
- `aria-label`, `aria-describedby` where appropriate
- Don't use `<div>`/`<span>` for clickable elements — use `<button>`/`<a>`

### Styling

- SLDS classes where possible
- Component-scoped CSS only — no global overrides
- 4-space indent, 120-character line max

### Performance

- Minimize reactive property changes (avoid unnecessary re-renders)
- `disconnectedCallback()` cleans up event listeners / timers
- Debounce search inputs — `timeout()` from `c/utils`

### Testing

- Jest tests in `__tests__/` alongside component
- Mock wire adapters and Apex methods
- Test user interactions, conditional rendering, error states

---

## Flow

### Documentation (required)

Every flow's description includes:
- Requirements for the flow to run
- Entry criteria
- Functional activities
- Outputs

### Naming convention

`{Object} - {Trigger/Action} - {Brief Purpose}`

Examples:
- `Account - On After Update - Set Status`
- `Quote_SCR_addQuoteLines` (Screen flow on Quote)
- `Contact_SCH_SendBirthdayEmails` (Scheduled on Contact)
- `Account_BeforeUpdate_SetTaxInformation` (Before-Update on Account)

### Bulk safety

- **No DML inside loops** — use collection variables, perform DML outside the loop
- Use new "In" / "Not In" operators (Winter '23+) to avoid queries inside loops
- Watch the 2,000 executed-element limit per flow interview — looping over 1,500 records with 4 elements per iteration = 6,000 executions = over limit

### Decision pattern after lookups

Always include a Decision element immediately after a Lookup/Get Records that's used later in the flow. Check for null/empty before referencing the result. Empty collections aren't null — use Assignment to a number variable if you need to decide on empty.

### Triggered automation strategy

- **One automation tool per object** as a default — mixing Apex triggers + flows + process builders creates unpredictable order-of-operations
- **Separate DML** to Apex; let declarative handle non-DML (email alerts, in-app notifications)
- **Before-Save flows** when updating the same record that triggered (significantly faster than After-Save; close to Apex performance)

### Subflows

Use when:
- Re-use across flows
- Complex processes (main flow + secondary flows)
- Permission handling (subflow with elevated permissions)

Watch:
- **Subflows break bulkification** — be cautious with database-heavy integrations
- More collaboration + testing required
- Debugging is harder
- UX overhead

### Fault paths (required for any flow that does DML or callouts)

- Every fault routes somewhere — display error screen, send alert, log to Nebula Logger
- Use a shared error-handling subflow so updates land in one place
- For enterprise implementations, log flow errors to the same location as Apex errors (Nebula Logger custom Log object)

### Logic abstraction

Don't hard-code values in flows. Use:
- **Custom Metadata** — for mappings (state → tax rate, record type → queue)
- **Custom Settings** — for config that changes per environment
- **Custom Labels** — for frequently used text (task descriptions, notifications)

### Common mistakes to avoid

- Building straight in production (always sandbox first)
- No fault paths
- Hard-coded IDs (use Get Records to retrieve)
- Complex formula variables in batch flows (formula performance degrades)
- Hitting the 2,000 element limit by looping too aggressively

### Bypass mechanism

Include a bypass in triggered automation for data loads / sandbox seeding. Custom Metadata or custom permission. Consistent location across automations.

---

## Testing

### What to test (priorities)

1. **Bulk scenarios** — 200+ records in every test class (catches governor limit issues)
2. **Permission tests** — `System.runAs()` for different profiles/perm sets when relevant
3. **Negative tests** — at least one per class testing invalid input, missing perms, boundary conditions
4. **Edge cases** — null record, max data size, missing fields

### Test data

- **Factory classes** (e.g., `TestDataFactory`) — centralize creation; never hardcode test data inline
- **Test data isolation** — `@TestSetup` or in-test; never depend on org data
- **Reproducibility** — tests pass independently of org state

### Test design

- **Quality > quantity** — 75% coverage is the SF minimum; SMBHD target is higher; meaningful asserts are required (no tests that just exercise code paths)
- **Assertions** — every test method has at least one `Assert.areEqual()`, `Assert.isTrue()`, `Assert.fail()`. Use `Assert` class, not legacy `System.assert()`.
- **Test pyramid** — many fast unit tests; fewer integration; minimal UI automation
- **Design for testability** — separate logic from DML/SOQL; small methods are naturally testable

### AI-generated tests

Watch for these failure modes in AI-written tests:
- Tests exercise code paths without asserting on the behavior
- Test data accidentally relies on org state
- Bulk-scenario tests that only insert 1-2 records
- Negative tests that don't actually trigger the failure they claim to test

Read every line. Run the tests locally. Verify coverage assertions are real.

### Resources

- Martin Fowler — [Practical Test Pyramid](https://martinfowler.com/articles/practical-test-pyramid.html)
- Robert C. Martin — *Clean Code* (Chapter on Unit Testing)
- ISTQB Foundation Level Syllabus (boundary value analysis, equivalence partitioning)
- *How Google Tests Software*
- *xUnit Test Patterns* by Gerard Meszaros (deeper dive on test smells)

---

## Debugging

### Apex debugging tools

| Tool | Use for |
|---|---|
| Developer Console — Logs | Inspect debug logs from a recent transaction |
| **Interactive Debugger** (paid Salesforce Inspector / Apex Debugger) | Step through Apex line-by-line; set breakpoints |
| **Log Analyzer** (Salesforce Inspector extension) | Parse + visualize debug logs |
| **Checkpoints** | Capture state at a specific line without modifying code |
| Trace flags | Increase log verbosity for a specific user / time window |

### Debug log levels

Adjust per investigation:
- `ERROR` only when looking for failures
- `DEBUG` for general flow tracing
- `FINE` / `FINER` rarely — produces huge logs
- Reset after — leaving high-verbosity trace flags wastes log space

### When stuck on Apex behavior

1. Reproduce with a known input (Anonymous Apex window)
2. Add `System.debug()` strategically (then remove before commit)
3. Use Log Analyzer to visualize the execution path
4. Add a Checkpoint at the suspect line
5. Escalate to Architect if reproducing requires production access ([[Architect Flagging Convention]])

---

## Pull Request review checklist

Reviewer checks (PFE / Architect / DM):

1. **Acceptance criteria** — all user stories, business rules, edge cases addressed
2. **Tests** — unit tests cover core logic paths; edge cases + failure scenarios tested; business logic validated (not just coverage)
3. **Shared logic impact** — dependencies + regression risks identified
4. **Readability** — clear names, comments explain *why*, minimal complexity
5. **Architecture consistency** — existing utilities/frameworks reused; standard design patterns
6. **Performance** — bulk-safe; efficient SOQL; no queries in loops; proper indexing/filters for large data
7. **Error handling** — exceptions handled or intentionally surfaced; no silent failures
8. **Security** — FLS/CRUD checks; `USER_MODE` or `SYSTEM_MODE` (no `SECURITY_ENFORCED`); no hardcoded sensitive values
9. **Side effects / assumptions** — external systems, flows, triggers considered; no hard assumptions about data state
10. **Documentation** — screenshots / Loom / test notes attached; test scenarios referenced in PR description
11. **Debug statements removed** — no `System.debug()` left in committed code

### Additional AI-augmented checks

When the PR contains AI-generated code:

12. **Build completeness** — per [[architecture/build-completeness]] — new custom object came with layouts/lists/related lists?
13. **Security ride-along** — new fields/classes have perm set assignments updated? Per [[security/access-matrix]]
14. **AI verification** — PFE has read every line; can defend every choice
15. **Source-marking** — per [[SMBHD Documentation Principles]] (cite input sources for synthesized artifacts; no AI-generation-flag policy)

---

## Deployment

### Rule #1 — only deploy modified files

```bash
# CORRECT
sf project deploy start --source-dir force-app/main/default/classes/MyClass.cls --target-org <alias>

# WRONG — never deploy whole force-app
sf project deploy start --source-dir force-app/ --target-org <alias>
```

### Pre-deployment checks

1. Tests pass locally
2. No `System.debug()` in committed code
3. Only the intended files are in `--source-dir`
4. `--target-org` is correct

### Validation-only

```bash
sf project deploy start --source-dir force-app/main/default/classes/MyClass.cls \
  --dry-run \
  --test-level RunSpecifiedTests \
  --tests MyClassTest \
  --target-org <alias>
```

### Apex tests with deploy

```bash
sf project deploy start \
  --source-dir force-app/main/default/classes/MyClass.cls \
  --source-dir force-app/main/default/classes/MyClassTest.cls \
  --test-level RunSpecifiedTests \
  --tests MyClassTest \
  --target-org <alias>
```

Production deployments follow the project's **deployment plan** ([[Deployment Plan]] — process-first TBD), not ad-hoc Claude Code deploys.

---

## Project-specific overrides

> Capture overrides here. Override = "this client deviates from the firm-wide standard for X reason." If the override applies firm-wide, update the standard, don't override per-project.

<!-- Example:
- Client has a legacy `WITH SECURITY_ENFORCED` codebase we're not refactoring this engagement. New code uses `USER_MODE`; legacy code left as-is.
- Client's Apex coverage threshold is 80% (they require above SF minimum 75% but below SMBHD 90% standard).
-->
