# Data Model — <Client>

> The org's schema at the level Claude needs to reason about this project. Not exhaustive — focused on the objects in scope + the relationships that matter.
>
> Architect-owned. Drafted during Constitution stage. Updated as the model evolves.

---

## Scope of this project

What this engagement is changing in the data model:

- <New custom objects being created — e.g., `Account_Plan__c`, `Service_Visit__c`>
- <Existing standard objects being extended — e.g., `Opportunity` gaining custom fields, `Account` gaining record types>
- <Objects this project touches but doesn't change — i.e., assumes they exist in their current form>

---

## Object relationships

```mermaid
erDiagram
    Account ||--o{ Opportunity : "has"
    Account ||--o{ Contact : "employs"
    Account ||--o{ Account_Plan__c : "is the subject of"
    Opportunity ||--o{ OpportunityLineItem : "has"
    Account_Plan__c ||--o{ Account_Plan_Objective__c : "tracks"
```

Replace this diagram with the actual relevant relationships. Keep it focused — every relationship on the diagram should be one Claude needs to know to generate work on this project.

---

## Key objects in scope

### `<Object_Name>`

- **Purpose:** <what this represents in the client's business>
- **Standard or Custom:** Standard / Custom
- **Record types** (if any):
  - <RT 1> — used for <case>
  - <RT 2> — used for <case>
- **Sharing model:** Private / Public Read Only / Public Read/Write / Controlled by Parent
- **Key fields:**
  - `Standard_Field` — <what it captures + any non-default usage>
  - `Custom_Field__c` — <description>
- **Relationships:**
  - <Parent_Object> ← parent of this
  - <Child_Object> → child(ren) of this
- **Automation that touches it:**
  - <Flow / Trigger names>
- **Special considerations:**
  - <Any limits, gotchas, client-specific quirks>

Repeat per object in scope.

---

## Standard SF features in use

| Feature | Configuration | Notes |
|---|---|---|
| Person Accounts | Enabled / Disabled | <If enabled, when to use vs. business Account> |
| Multi-Currency | Enabled / Disabled | <If enabled, base currency + dated exchange rates> |
| Field Service Lightning | Enabled / Disabled | <If enabled, key objects affected> |
| Approval Processes | <Yes — see below> | |
| Salesforce Shield | Enabled / Disabled | <If enabled, restricts AI sandbox connection — see [[ai-strategy]] + [[Org Connection Discipline Policy]]> |

---

## Approval processes

For each Approval Process in scope:

### <Approval Process Name>

- **Object:** <Object>
- **Trigger:** <when it starts>
- **Approvers:** <hierarchy / queue / user>
- **Final action:** <what happens on approval / rejection>
- **AI guidance:** <what Claude should/shouldn't do with records in the approval flow>

---

## Data volume + scale

| Object | Approx record count | Growth rate | Implications |
|---|---|---|---|
| Account | <N> | </year> | <e.g., batch-friendly; consider indexing> |
| Opportunity | <N> | <> | |
| <Custom Object> | <N> | <> | |

Drives decisions about: governor limits, indexing, archival strategy, batch async vs synchronous.

---

## Field-level encryption (Shield) + sensitive data

If the org uses Salesforce Shield Platform Encryption, list the fields encrypted at rest:

| Object.Field | Encryption | Notes |
|---|---|---|
| <Object.Field> | Probabilistic / Deterministic | <If deterministic, supports SOQL = but not LIKE> |

---

## Cross-references

- Security model + perm set access for these objects: [[access-matrix]]
- Build standards for new custom objects: [[build-completeness]]
- Integration points where data flows in/out: [[integrations]]

---

## Open

- <Schema decisions still being finalized>
- <Areas where Discovery hasn't fully clarified the model yet>
