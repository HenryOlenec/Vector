# Do Not Touch — <Client>

> Specific objects, fields, flows, classes, orgs, or other artifacts that Claude must NOT modify without explicit Architect approval.
>
> PFE adds entries as they surface; Architect adds entries for architectural / compliance reasons. **Claude reads this on every session that touches the project and surfaces it explicitly when relevant.**

---

## How Claude uses this

At session start, Claude reads the Constitution (including this file). Before any action that might touch a listed item:

1. Recognize the item is on the list
2. Surface this to the PFE: "This would touch [item] which is on the do-not-touch list. The reason given: [reason]. Proceed?"
3. Wait for explicit confirmation

---

## Categorical exclusions (firm-wide, always apply)

- Production org (per [[Org Connection Discipline Policy]]) — connections only with documented justification
- Protected-industry orgs — never connect without Architect + DM clearance

---

## Project-specific do-not-touch

### Objects / Records

| Item | Reason | Approver to override |
|---|---|---|
| `<Object>` | <Why it's off-limits> | Architect / DM / Client |
| `<Object.Field>` | <Why> | <Who> |
| Specific record IDs: `<Id>` | <Why> | <Who> |

### Flows

| Flow | Reason | Approver |
|---|---|---|
| `<Flow_Name>` | <Why — e.g., "load-bearing integration flow; changes require integration partner notification"> | <Who> |

### Apex classes / triggers

| Class/Trigger | Reason | Approver |
|---|---|---|
| `<ClassName>` | <Why — e.g., "managed package code; modifications require package owner approval"> | <Who> |

### Configurations

| Item | Reason | Approver |
|---|---|---|
| <e.g., Org-wide email settings> | <e.g., Client compliance requirement> | <Who> |
| <e.g., Specific approval process> | <e.g., Tied to legal contracts> | <Who> |

---

## Hard exclusions (no override possible without senior leadership)

| Item | Reason |
|---|---|
| <e.g., All PHI fields on Account> | <HIPAA — client engagement specifically excludes us from PHI access> |
| <e.g., Encryption key management> | <Shield + compliance>  |

---

## How to add an entry

When you discover something that shouldn't be modified:

1. Add to the relevant table above with the reason + approver
2. Reference in `decisions/decisions-log.md` if it stemmed from a material decision
3. Bring it up in Friday Pod Planning so the rest of the pod knows
4. If it's project-wide-critical, also notify the Architect for visibility

---

## When something comes off the list

If an item gets unlocked (e.g., we've now scoped the integration migration and `<Flow>` is fair game):

- Cross out the entry with a date and "Unlocked YYYY-MM-DD — see decisions/decisions-log.md entry from same date"
- Don't delete — the historical record matters
