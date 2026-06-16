# Access Matrix — <Client>

> The lookup table Claude uses to know which perm set grants access to which object/field/class/etc. The load-bearing file for **security-at-build-time** — when Claude creates new metadata, it reads here to know where to add the access.
>
> Architect-owned. Maintained as new artifacts get added.

---

## How to read this

For each object or feature: which perm sets grant which level of access.

When Claude (or a PFE) adds a new field, the row for the parent object tells which perm sets to update. If the field is sensitive, it may need its own row.

---

## Object access matrix

| Object | Perm set | C | R | E | D | View All | Modify All |
|---|---|---|---|---|---|---|---|
| Account | Sales_Account_Mgmt | ✓ | ✓ | ✓ | | | |
| Account | Sales_Account_View_Only | | ✓ | | | | |
| Account | Operations_Account_Admin | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| Opportunity | Sales_Opportunity_Mgmt | ✓ | ✓ | ✓ | | | |
| Lead | Marketing_Lead_Mgmt | ✓ | ✓ | ✓ | | | |
| <Custom Object> | <Perm Set> | | | | | | |

Add rows for every object touched by this project. Standard objects + custom objects.

---

## Field-level matrix (sensitive fields only)

Most fields inherit from object-level. List exceptions here — fields that need specific perm-set treatment beyond the object default.

| Object.Field | Perm set | Edit | Read |
|---|---|---|---|
| Account.SSN__c | HR_PII_Access | ✓ | ✓ |
| Account.SSN__c | Sales_Account_Mgmt | | (no read) |
| Opportunity.Discount_Percent__c | Sales_Approver | ✓ | ✓ |
| Opportunity.Discount_Percent__c | Sales_Opportunity_Mgmt | | ✓ |
| <Object.Field> | <Perm Set> | | |

---

## Apex class access

For invocable Apex (Flow-callable, REST, called from LWC):

| Class | Perm set |
|---|---|
| AccountStatusUpdater | Sales_Account_Mgmt |
| InvoiceGenerator | Finance_Invoice_Mgmt |
| <Class> | <Perm Set> |

---

## Tab + App access

| Tab / App | Perm sets that show it |
|---|---|
| Sales App | Sales_* perm sets |
| Operations App | Operations_* perm sets |
| <Tab/App> | <Perm sets> |

---

## Custom permissions

| Custom Permission | Granted by | Purpose |
|---|---|---|
| Bypass_Validation_Rules | Operations_Admin_Override | Mass updates / data loads |
| Approve_High_Value_Deal | Sales_Approver | Deal approval over threshold |
| <Custom Perm> | <Perm Set> | <Purpose> |

---

## How Claude uses this matrix

When generating any new artifact:

1. **New custom field on `Account`** → look up `Account` rows → for each perm set granting Account access at the appropriate level, decide whether the new field should inherit the same access. Update relevant perm sets to include FLS on the new field.
2. **New Apex class** → ask "what perm set should grant access?" → look up similar classes → update that perm set.
3. **Unsure** → ask PFE / Architect, don't guess.

The matrix is the load-bearing file for build-time security ride-along (per [[build-completeness]]).

---

## Maintenance

- Update this matrix every time a new perm set is created or substantively changed
- Architect reviews changes during Constitution amendments (per [[Constitution Structure]])
- Stale matrix = AI making wrong guesses about access → security gaps OR access fires at go-live

---

## Open

- <Fields/classes still being designed>
- <Compliance-driven access decisions still pending Architect approval>
