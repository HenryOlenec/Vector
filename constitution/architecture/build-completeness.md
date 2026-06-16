# Build Completeness — <Client>

> What "done" means for each artifact type. AI must produce the complete bundle, not the skeleton. PFE either ships the full set or surfaces explicitly what's missing and why.
>
> **The principle:** every artifact ships with everything that makes it usable for the people who'll touch it (Admins, end-users, integrations, future devs). Don't defer page layouts, perm set updates, or related lists "until later" — later becomes go-live fire.

---

## Custom Object — done means

- [ ] **Object definition** with Description populated (1-2 sentences: what it represents)
- [ ] **Standard fields** enabled / disabled per the use case (e.g., Activities, History tracking, Reports)
- [ ] **Required fields** populated with Description + Help Text
- [ ] **Sharing model** set (Private / Public Read Only / Public Read/Write / Controlled by Parent)
- [ ] **Record types** if multiple business processes apply
- [ ] **Compact layout** (Lightning) configured — fields users see in the highlights panel
- [ ] **Search layouts** configured — List View columns, Search Results, Lookup Dialogs, Recent items
- [ ] **List views** — at minimum: "All [Objects]" + one usable filtered view (e.g., "My Active [Objects]")
- [ ] **Page layout** (Lightning App Builder page / flexipage; Classic page layout if applicable)
- [ ] **Related lists** configured on parent objects where this is a child
- [ ] **Validation rules** for required business constraints
- [ ] **Perm set / perm set group** updated to grant object access (per [[access-matrix]])

---

## Custom Field — done means

- [ ] Field with **Label** + **API Name** following [[naming]]
- [ ] **Description** populated (what the field captures)
- [ ] **Help Text** populated (user-facing guidance)
- [ ] **Field-Level Security** — edit + read access for relevant perm sets (per [[access-matrix]])
- [ ] **Page layouts** updated to include the field where users need it
- [ ] **List views** updated if the field is a filter or display column
- [ ] **Reports / report types** reviewed if the field is reportable
- [ ] **Compact layout** updated if the field is high-visibility
- [ ] If lookup: **related list** added to the parent object's page layout

---

## Flow — done means

- [ ] **Description** populated with: requirements, entry criteria, functional activities, outputs
- [ ] **Name** per the naming convention (see [[naming]] — typically `{Object}_{Trigger/Action}_{Brief Purpose}`)
- [ ] **Entry criteria** explicit and minimal (don't run on every record change)
- [ ] **Fault paths** for every DML operation and external callout
- [ ] **Bypass mechanism** wired up (Custom Metadata / custom permission per [[coding-standards#Flow]])
- [ ] **Subflows** extracted for reused logic OR for permission-elevated operations
- [ ] **Decision elements** after every Get Records that's used downstream (null/empty check)
- [ ] **Test scenarios** documented (passes, fault, edge cases)
- [ ] **Before-Save** chosen over After-Save when updating the same record

---

## Apex Class — done means

- [ ] Class with **comment block at top** (purpose, key behavior)
- [ ] **Methods named** per `[[coding-standards#Apex]]` conventions
- [ ] **Bulk-safe** — handles 200+ records; no SOQL/DML in loops
- [ ] **Error handling** via `ExceptionService` (SMBHD Utils)
- [ ] **`USER_MODE`** for queries unless system access explicitly required
- [ ] **No `System.debug()`** in committed code
- [ ] **Test class** alongside with **90%+ coverage on the new code** (SF minimum is 75%; SMBHD bar is higher)
- [ ] Test class includes: **bulk scenarios (200 records)**, **negative tests**, **permission tests** where relevant
- [ ] **Perm set** updated to grant class access if it's invocable externally (e.g., from Flow, LWC, REST)

---

## Apex Trigger — done means

- [ ] **One trigger** per object (delegating to handler — no logic in trigger body)
- [ ] **Handler class** extends `TriggerHandler` (SMBHD Utils)
- [ ] **`Trigger_Setting__mdt`** record exists with `Active__c = true`
- [ ] **Bulk-safe** (per Apex Class standards above)
- [ ] **Recursion control** via `TriggerHandler.bypass()` where needed
- [ ] **Test class** covering trigger handler methods with bulk + negative + permission scenarios

---

## LWC — done means

- [ ] **Bundle** complete: `.html`, `.js`, `.js-meta.xml`, optional `.css`
- [ ] **`.js-meta.xml`** specifies `isExposed`, target containers (record page / app page / etc.), target objects
- [ ] **Loading state** rendered while data fetches
- [ ] **Error state** rendered when data fetch fails (using `c-messages` per [[coding-standards#LWC]])
- [ ] **Empty state** rendered when there's no data to show
- [ ] **Accessibility** — semantic HTML, aria labels, keyboard nav, screen-reader-friendly
- [ ] **SLDS classes** for styling (no custom CSS unless specified)
- [ ] **Jest tests** in `__tests__/` covering wire success, error, user interactions, conditional rendering
- [ ] **Page / flexipage** updated to include the component where users need it
- [ ] **Perm set** updated to grant component access (if relevant)

---

## Permission Set — done means

- [ ] **Naming convention** followed (per [[naming]])
- [ ] **Label** + **Description** populated (what role/capability this perm set represents)
- [ ] **Object permissions** explicit per object (Create / Read / Edit / Delete / View All / Modify All)
- [ ] **Field permissions** explicit (no relying on "all fields" defaults)
- [ ] **Apex class access** for classes this perm set's users need to invoke
- [ ] **Tab settings** if visibility of tabs is part of the role
- [ ] **App settings** if app-level visibility is part of the role
- [ ] **Record type defaults** if multiple record types apply
- [ ] Assignment via **perm set group** OR directly to users per the project's pattern

---

## Validation Rule — done means

- [ ] **Description** populated (what it enforces + why)
- [ ] **Error condition formula** correct (remember: TRUE means validation FAILS)
- [ ] **Error message** user-friendly + actionable ("Please enter a date within 90 days" not "Invalid date")
- [ ] **Active** flag set appropriately (deactivate to bypass during data load if needed)
- [ ] **Tested** against the records expected to violate it AND the records expected to pass

---

## Page Layout (Classic) — done means

- [ ] All **relevant fields** in appropriate sections
- [ ] **Related lists** configured for child objects with appropriate columns
- [ ] **Mobile cards** configured for the Salesforce mobile app
- [ ] **Buttons + custom actions** included
- [ ] **Field-level access** aligned with the perm sets it'll be visible to

(Lightning App Builder pages — flexipages — have analogous expectations: tabs, regions, component placement, target audience visibility.)

---

## Integration — done means

See [[integrations]] for the full integration documentation expectations + per-integration documentation template.

---

## How Claude verifies build completeness

When generating any of the above, Claude:

1. **Reads this file** at session start (loaded via Constitution)
2. **Produces the full set** for the artifact type — not just the primary artifact
3. **Cross-checks against** `[[access-matrix]]` for perm set ride-along
4. **Reports** what was produced + what was deferred + why

If Claude is unsure where a new field/class should be granted access in the security architecture, it asks the PFE — does not guess silently.

---

## What "skeleton" looks like — to recognize and reject

Examples of incomplete shipping:
- New custom object with only the object + 2 fields; no layouts, no list views, no perm set, no related lists
- New Apex class with a test class that only covers happy path; no bulk, no negative, no permission tests
- New LWC that renders for data-present but has no loading or error states; no Jest tests
- New flow with no fault path; no entry criteria; no description
- New custom field with no Help Text, no perm set assignment, not on any page layout

**If a PR contains any of the above, reviewer flags + the change goes back.**

---

## Project-specific overrides

<!-- Capture any deviations from the firm-wide standard for this engagement:
- Client legacy reason
- Client-specific page layout conventions
- etc.
-->
