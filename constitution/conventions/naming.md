# Naming Conventions — <Client>

> Naming patterns specific to this project. Firm-wide defaults come from [[coding-standards]]. Override here only when the client has a specific deviation.

---

## SMBHD defaults (firm-wide)

| Element | Pattern | Example |
|---|---|---|
| Apex class | `PascalCase` | `AccountService` |
| Apex test class | append `Test` | `AccountServiceTest` |
| Apex method | `camelCase` | `getActiveAccounts()` |
| Constant | `UPPER_SNAKE_CASE` | `MAX_RETRY_COUNT` |
| Custom field API | `Pascal_With_Underscores__c` | `Account_Status__c` |
| Custom object API | `Pascal_With_Underscores__c` | `Account_Plan__c` |
| LWC folder + file | `camelCase` | `invoiceLineEditor` |
| Flow name | `{Object}_{Action}_{Brief Purpose}` | `Account_BeforeUpdate_SetStatus` |
| Permission Set | `{Area}_{Capability}` | `Sales_Account_Mgmt` |
| Perm Set Group | matches role | `Sales_Manager_PSG` |
| Validation Rule | `{Field/Concept}_{Constraint}` | `Status_Required_On_Close` |

---

## Project-specific overrides

<!-- E.g., client uses domain prefix on all custom objects:
- Custom objects: `ACME_<Name>__c` (matches their internal naming)
- Custom fields on standard objects: no prefix
-->

---

## Branch naming

Per [[Git Standard and Repo Conventions]]:
- `feature/<short-desc>` — new functionality
- `fix/<short-desc>` — bug fixes
- `chore/<short-desc>` — refactor / tooling

If your team uses Work Item IDs in branch names, follow that convention here.

---

## File naming in `working/`

Per [[working-folders]]: lowercase-with-hyphens, dated where relevant (YYYY-MM-DD-topic.md).

---

## Project-specific gotchas

<!-- E.g., this client has legacy `acme__` prefixed fields from a managed package; don't confuse with their actual custom fields -->
