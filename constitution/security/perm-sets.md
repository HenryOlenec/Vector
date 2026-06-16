# Permission Sets — <Client>

> The perm sets that exist on this project + their purpose. SMBHD pushes object/field/feature permissions to perm sets, not profiles — see [[coding-standards#Permission Set]] and the principles below.
>
> Architect-owned. Filled in during Constitution stage. Updated as new perm sets get added.

---

## Design principles

- **Minimal profiles.** Profiles cover app/system access only; everything else is in perm sets.
- **One capability per perm set** (where reasonable). E.g., "Strategic Account Management" not "All The Things An Account Manager Does."
- **Compose via perm set groups** ([[perm-set-groups]]) to assign multiple perm sets together cleanly.
- **Naming convention:** `{Area}_{Capability}` or `{Object}_{Verb}` — capture in [[naming]].
- **Description populated** on every perm set so future devs (and Claude) know what it's for.

---

## Permission set catalog

| Name | Label | Purpose | Assigned to (roles or groups) |
|---|---|---|---|
| `<API_Name>` | <Display Label> | <What this perm set grants — 1 line> | <Which roles / perm set groups include it> |
| | | | |

Add a row per perm set. Group rows by capability area if it helps readability.

---

## Per-perm-set detail (for non-trivial ones)

For perm sets that grant complex combinations, drop a short section:

### <Perm Set Name>

- **Object permissions:** <list — Create/Read/Edit/Delete/View All/Modify All per object>
- **Field permissions:** <key fields with edit access; defer most to access-matrix>
- **Tab settings:** <tabs this perm set makes visible>
- **App settings:** <app visibility>
- **Apex class access:** <classes this perm set's users can invoke>
- **Custom permissions:** <custom permission flags this grants>
- **Record type defaults:** <if multi-record-type>
- **Why it exists:** <1 line — the business reason>

---

## What goes in profiles vs perm sets

| In profiles | In perm sets |
|---|---|
| User license type | Object CRUD |
| App visibility (limited set) | Field permissions |
| Login hours / IP ranges | Tab visibility |
| Default record types | Apex class access |
| Page layout assignments (legacy) | Custom permissions |
| | App visibility (most) |
| | Page layout assignments (modern, via dynamic forms / app builder) |

SMBHD default: **Standard User profile** + perm sets for everything else.

---

## How Claude uses this

When creating a new field, class, tab, app, or other access-controlled metadata:
1. Read this file + [[access-matrix]] to determine which existing perm set the new artifact belongs in
2. Update the perm set's metadata to include the new artifact's permission
3. Surface the update in the PR description ("Updated `Sales_Strategic_Account_Mgmt` perm set to include new field `Account.Strategic_Tier__c`")

If Claude isn't sure which perm set applies → ask the PFE. Don't guess.

---

## Open

- <Perm sets still being designed>
- <Migration plan if the client is moving FROM profile-heavy access TO perm-set-driven access>
