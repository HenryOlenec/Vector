---
name: sf-flexipages
description: "Generate and modify Salesforce FlexiPage (Lightning Page) XML metadata. Use when: creating record pages, home pages, app pages, utility bars, adding tabs or components to Lightning pages, configuring Dynamic Forms field sections, setting up component visibility rules, embedding dashboards or reports on pages, or modifying flexipage XML."
---

# SF FlexiPages Skill

Generate deployable FlexiPage XML metadata for Salesforce Lightning pages — record pages, home pages, app pages, and utility bars.

## When to Use

- Creating a new Lightning page (record, home, app, or utility bar)
- Adding/removing/reordering components on an existing flexipage
- Setting up tabs with content (Details, Related Lists, Activity, custom)
- Adding component or field visibility rules (conditional display)
- Building Dynamic Forms pages with field sections and individual fields
- Embedding dashboards, report charts, or Visualforce pages
- Configuring utility bar items for console apps
- Converting a page layout to Dynamic Forms in metadata

## Architecture

A FlexiPage is an XML file defining a page's layout through **regions**, **components**, and **fields**, linked together by **facet references**.

```
FlexiPage
├─ flexiPageRegions[]          ← Regions (type: Region, Facet, or Background)
│  ├─ itemInstances[]          ← Components or fields in this region
│  │  ├─ componentInstance     ← A UI component (system, custom, or layout)
│  │  │  ├─ componentName      ← e.g. "force:highlightsPanel"
│  │  │  ├─ identifier         ← Unique ID within the page (max 120 chars)
│  │  │  ├─ componentInstanceProperties[]  ← Configuration key-value pairs
│  │  │  └─ visibilityRule?    ← Optional conditional display
│  │  └─ fieldInstance         ← A Dynamic Forms field
│  │     ├─ fieldItem          ← e.g. "Record.Name"
│  │     ├─ identifier         ← e.g. "RecordNameField"
│  │     ├─ fieldInstanceProperties[]  ← uiBehavior (none/required/readonly)
│  │     └─ visibilityRule?    ← Optional conditional display
│  ├─ name                     ← Region name (e.g. "header", "main", "Facet-UUID")
│  └─ type                     ← Region | Facet | Background
├─ masterLabel                 ← Display name in Setup
├─ sobjectType?                ← Object API name (RecordPage only)
├─ template                    ← Page template (defines available regions)
└─ type                        ← RecordPage | HomePage | AppPage | UtilityBar
```

### Facet Reference Pattern

Tabs and field sections use a **facet reference chain** — components point to facets by name:

```
Region "main"
└─ flexipage:tabset (tabs → "Facet-tabs")
   └─ Facet "Facet-tabs"
      ├─ flexipage:tab (body → "Facet-detailContent")
      └─ flexipage:tab (body → "Facet-relatedContent")
         └─ Facet "Facet-relatedContent"
            └─ force:relatedListContainer
```

Every facet referenced by a component **must exist** as a `<flexiPageRegions>` with matching `<name>` and `<type>Facet</type>`.

### Templates

| Template | Page Type | Regions | Use Case |
|----------|-----------|---------|----------|
| `flexipage:recordHomeTemplateDesktop` | RecordPage | header, main, sidebar | Standard 2-column |
| `flexipage:recordHomeSingleColTemplateDesktop` | RecordPage | header, leftcol | Full-width (no sidebar) |
| `flexipage:recordHomeWithSubheaderTemplateDesktop` | RecordPage | header, subheader, main, sidebar | With Path Assistant |
| `home:desktopTemplate` | HomePage | main, sidebar | Home page |
| `flexipage:defaultAppHomeTemplate` | AppPage | main | Single-region app |
| `one:utilityBarTemplateDesktop` | UtilityBar | utilityItems, backgroundComponents | Console utility bar |

## Procedure

### 1. Determine Page Type and Template

Ask or infer:
- **What object?** → RecordPage with `sobjectType`
- **Home page?** → HomePage (no sobjectType)
- **Custom app page?** → AppPage
- **Utility bar?** → UtilityBar

Choose template based on layout needs. Default to `flexipage:recordHomeTemplateDesktop` for record pages unless the user needs full-width or a path assistant.

### 2. Select Template and Load It

Load the appropriate template from [templates.md](./references/templates.md). Replace placeholders:
- `{PAGE_LABEL}` → descriptive name (e.g. "Account Record Page")
- `{OBJECT_API_NAME}` → object API name (e.g. "Account")

### 3. Compose Components

Reference [component-catalog.md](./references/component-catalog.md) for available components and their properties.

**For each component**:
1. Create the `<componentInstance>` with appropriate properties
2. Assign a unique `identifier` following the naming conventions
3. Add a `<visibilityRule>` if conditional display is needed (see [visibility-rules.md](./references/visibility-rules.md))

### 4. Build Tab Structure (if needed)

Tabs require three layers of facets. Build bottom-up:

1. **Content facets**: Create `<flexiPageRegions type="Facet">` for each tab's content
2. **Tab definitions facet**: Create a facet with `<flexipage:tab>` instances, each referencing a content facet via the `body` property
3. **Tabset**: Place `<flexipage:tabset>` in the main region, referencing the tab definitions facet via the `tabs` property

Use `Standard.Tab.*` values for standard tab titles:
- `Standard.Tab.detail` → "Details"
- `Standard.Tab.relatedLists` → "Related"
- `Standard.Tab.activity` → "Activity"
- `Standard.Tab.collaborate` → "Collaborate"

Set `active` = `true` on exactly one tab.

### 5. Add Dynamic Forms Fields (RecordPage only)

If the user wants individual field control, use Dynamic Forms instead of `force:detailPanel`. See [dynamic-forms.md](./references/dynamic-forms.md).

Build bottom-up:
1. **Field facets**: Create facets containing `<fieldInstance>` items
2. **Column components**: Create `flexipage:column` instances referencing field facets
3. **Columns facet**: Group columns in a container facet
4. **Field section**: Create `flexipage:fieldSection` referencing the columns facet

### 6. Configure Visibility Rules

Add `<visibilityRule>` to any component or field that should display conditionally. See [visibility-rules.md](./references/visibility-rules.md).

Common patterns:
- Show by record type: `{!Record.RecordType.DeveloperName} EQUAL TypeName`
- Show by profile: `{!$User.Profile.Name} EQUAL ProfileName`
- Show on mobile/desktop: `{!$Client.FormFactor} EQUAL Small/Large`
- Show by permission: `{!$Permission.CustomPermission.Name} EQUAL true`

### 7. Validate and Save

Run the validation checklist (see Guards below), then save to:
```
force-app/main/default/flexipages/{API_Name}.flexipage-meta.xml
```

## UX Best Practices

### Information Density
- **2-3 tabs maximum** for simple objects. 5-8 tabs for complex objects with many related lists.
- **Details tab first** (set `active=true`) — users expect to see record fields immediately.
- Place the most important components **above the fold** in the first tab.

### Tab Organization
- Use standard tab names when applicable (`Standard.Tab.detail`, `Standard.Tab.relatedLists`).
- Group related content: financial fields in one tab, operational fields in another.
- Put action-oriented content (chatter, activity) in dedicated tabs rather than cluttering the sidebar.

### Conditional Content
- Use `flexipage:richText` with visibility rules for **contextual warnings** (e.g., credit hold alerts, sync status).
- Use field-level visibility to **simplify forms** — show bug-specific fields only on Bug record types.
- Use `{!$Permission.CustomPermission.*}` to **gate sensitive sections** rather than creating separate pages.

### Related Lists
- Use `force:relatedListContainer` for "show all related lists" (simplest).
- Use `force:relatedListSingleContainer` when you need to control which related lists appear, their order, and row counts.
- Use `lst:dynamicRelatedList` for filtered/custom views of related records.

### Mobile Considerations
- On Dynamic Forms pages, include `force:recordDetailPanelMobile` for mobile fallback.
- Use `{!$Client.FormFactor}` visibility to show simplified content on phones.
- Test that tab-heavy pages remain usable on small screens.

### Sidebar Usage (2-column template)
- Sidebar is ideal for: Chatter feed, activity timeline, approval cards, key metrics.
- Don't overload the sidebar — 2-3 components maximum.
- For data-heavy objects, consider the full-width single-column template instead.

## Common Gotchas

1. **HTML in richText must be XML-entity-encoded**: `<p>` → `&lt;p&gt;`, `"` → `&quot;`. Raw HTML in `richTextValue` will break XML parsing.

2. **Identifiers must be unique within the page**: Duplicate identifiers cause silent failures or deployment errors. Max 120 characters.

3. **Facet references must match**: Every facet name referenced in a `body` or `tabs` property must correspond to an existing `<flexiPageRegions>` with that exact `<name>`.

4. **Standard tab titles are system values**: Use `Standard.Tab.detail` not `"Details"` for standard tab labels. Using the display text creates a custom tab with that label.

5. **Single-column template uses `leftcol`**: The `flexipage:recordHomeSingleColTemplateDesktop` uses `leftcol` as the main region name, not `main`.

6. **100 components per region**: Each `<flexiPageRegions>` can contain up to 100 `<itemInstances>`.

7. **Decorator properties are UtilityBar only**: The `<type>decorator</type>` property type (for height, width, icon, label) is only valid on components in `utilityItems` regions.

8. **valueList format (API v49.0+)**: Array properties use `<valueList><valueListItems><value>...</value></valueListItems></valueList>`. Older comma-separated format is not supported in current API versions.

9. **Dynamic Forms object support**: Not all standard objects support Dynamic Forms. Objects like Campaign, Product, and Task cannot use `FieldInstance`. Check LWC-enablement first.

10. **Deploy creates the page but doesn't activate it**: After deploying, the page must be activated (assigned to app/record type/profile) via Setup or by deploying a corresponding `flexipageAccess` record.

## Guards

Before saving the generated XML, verify:

- [ ] `masterLabel` is set and descriptive
- [ ] `sobjectType` is set (RecordPage only) and matches the target object
- [ ] `template > name` matches the page type
- [ ] `type` is one of: `RecordPage`, `HomePage`, `AppPage`, `UtilityBar`
- [ ] All `identifier` values are unique within the page
- [ ] All facet references (`body`, `tabs`, `columns` property values) correspond to existing `<flexiPageRegions>` by name
- [ ] Exactly one tab has `active` = `true` per tabset
- [ ] HTML in `richTextValue` is XML-entity-encoded
- [ ] `<type>decorator</type>` is only used in UtilityBar utility items
- [ ] No duplicate `fieldItem` values across all `FieldInstance` elements
- [ ] File is saved to `force-app/main/default/flexipages/{API_Name}.flexipage-meta.xml`

## Deployment

Deploy using the sf-deploy skill:

```bash
sf project deploy start \
  --source-dir force-app/main/default/flexipages/{PageName}.flexipage-meta.xml \
  --target-org <alias>
```

FlexiPages do not require test classes for deployment. After deployment, activate the page via Setup > Lightning App Builder or by assigning it as the org default / app default / record-type-and-profile assignment.

## Scope Limitations

This skill covers Lightning Experience page types: RecordPage, HomePage, AppPage, UtilityBar. The following are out of scope (may be added in future versions):

- **Experience Builder pages** (`CommAppPage`, `CommCheckoutPage`) — same XML structure but different templates and region locking
- **FlexiPageEvent (interactions)** — inter-component event wiring (API v53.0+), advanced feature for reactive pages
- **Email Application Pane pages** — specialized for Outlook/Gmail integration
