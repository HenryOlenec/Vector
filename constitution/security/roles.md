# Roles — <Client>

> The user roles inside the client org and what each one does. Drives the perm set + perm set group design in the rest of `security/`.
>
> Architect-owned. Drafted during Constitution stage (Stage 4 of [[PFE Engagement Lifecycle]]). Updated as the role model evolves.

---

## Roles overview

| Role | Headcount (~) | Primary activities | Key SF capabilities needed |
|---|---|---|---|
| <Role 1 — e.g., Inside Sales Rep> | <50> | <main job; what they do in SF daily> | <objects + key actions; e.g., create + edit Leads, convert to Opp, update Opp stages> |
| <Role 2 — e.g., Sales Manager> | <8> | <main job> | <objects + actions; e.g., view team's pipeline, run forecasts, approve discounts> |
| <Role 3 — e.g., Operations Admin> | <2> | <main job> | <objects + actions> |

Add as many as the client org reasonably has. Aim for the meaningful roles, not every job title.

---

## Per-role detail

For each role, fill in:

### <Role Name>

- **Headcount:** ~N
- **Reports to:** <role / department>
- **Primary system(s) they work in:** Salesforce + <other tools>
- **Activities in Salesforce (typical day/week):**
  - <Activity 1>
  - <Activity 2>
- **Records they own:** <which objects they create / are assigned to>
- **Records they need to see (but not modify):** <objects/records they have read but not edit access>
- **Records that are off-limits:** <objects/records they should never see — drives sharing rules + FLS>
- **Reports & dashboards they need:** <list of report categories they consume>
- **Special permissions:** <e.g., approval authority, mass edit, export reports>
- **Skill level with SF:** Novice / Intermediate / Power user

---

## Activity → Permission mapping

For Claude to assign permissions automatically when generating new fields/classes/objects, the activity list above translates into specific permissions. The mapping lives in [[access-matrix]].

When Claude creates a new artifact:
1. It identifies which roles will interact with it (from this file)
2. It cross-references [[access-matrix]] to determine which perm sets need updating
3. It updates the relevant perm sets so the artifact is accessible from day one

---

## Open

- <Roles still being clarified>
- <Activities the Architect needs to validate with the client>
