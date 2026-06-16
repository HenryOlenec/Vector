# Permission Set Groups — <Client>

> Perm set groups that bundle perm sets for assignment to users. Maps roles ([[roles]]) → perm sets ([[perm-sets]]).
>
> Architect-owned. Filled in during Constitution stage.

---

## Why perm set groups

Without groups, assigning 8 perm sets to 50 sales reps means 400 individual assignments. With groups, you assign 1 group to 50 users. Plus role evolution = update the group, not every user.

**SMBHD default:** every role from [[roles]] has a matching perm set group. Users get assigned to a group based on their role.

---

## Catalog

| Group name | Maps to role | Member perm sets | Notes |
|---|---|---|---|
| `<API_Name>` | <Role> | <comma-separated perm set names> | <any caveats> |
| | | | |

---

## Per-group detail

For each group:

### <Group Name>

- **Mapped to role:** <Role from [[roles]]>
- **Member perm sets:**
  - <Perm Set 1> — <why it's in this group>
  - <Perm Set 2> — <why>
  - <Perm Set 3> — <why>
- **Muting perm set** (if used to remove access for this group specifically): <Muting PS name>
- **Users assigned:** <list or "TBD — via assignment automation">

---

## Assignment mechanics

- Direct assignment to groups (Setup → Permission Set Groups → Manage Assignments)
- OR via Apex / Flow on user creation (per [[New Employee Onboarding]])
- OR via SCIM provisioning from an IdP if SSO is set up that way

For this project, assignment happens via: <method>

---

## Muting perm sets (use sparingly)

Muting perm sets remove access granted by other perm sets in the same group. Use when:
- A subset of users in a role should NOT have a specific permission
- Easier to add a muting perm set than create a separate role

Don't use muting when:
- The role distinction is broad — create separate perm set groups instead
- You're trying to "fix" an over-permissioned base perm set — fix the base instead

---

## Open

- <Groups still being designed>
- <Assignment automation needs (e.g., flow on new user creation)>
