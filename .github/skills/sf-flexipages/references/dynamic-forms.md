# Dynamic Forms Reference

Dynamic Forms replaces the monolithic `force:detailPanel` with individual `FieldInstance` and `flexipage:fieldSection` components, enabling per-field placement, visibility rules, and UI behavior control. Available in API version 49.0+ on LWC-enabled objects.

## When to Use Dynamic Forms

- **Field-level visibility**: Show/hide individual fields based on record data, user profile, or device
- **Custom field ordering**: Place fields in any region, tab, or section — not limited to page layout order
- **Mixed layouts**: Combine field sections with other components (charts, related lists, custom LWC) in the same tab
- **Reduced page layout count**: Use visibility rules instead of multiple page layouts per record type

## Architecture: Nesting Hierarchy

```
flexipage:fieldSection
├─ columns → Facet containing flexipage:column instances
│  ├─ flexipage:column
│  │  └─ body → Facet containing FieldInstance items
│  │     ├─ FieldInstance (Record.Name)
│  │     ├─ FieldInstance (Record.Status__c)
│  │     └─ FieldInstance (Record.Priority__c)
│  └─ flexipage:column
│     └─ body → Facet containing FieldInstance items
│        ├─ FieldInstance (Record.OwnerId)
│        └─ FieldInstance (Record.CreatedDate)
```

Each level is a separate `<flexiPageRegions>` block linked by Facet references.

## FieldInstance

Represents a single field on a Dynamic Forms page.

```xml
<itemInstances>
    <fieldInstance>
        <fieldInstanceProperties>
            <name>uiBehavior</name>
            <value>none</value>
        </fieldInstanceProperties>
        <fieldItem>Record.Status__c</fieldItem>
        <identifier>RecordStatus__cField</identifier>
    </fieldInstance>
</itemInstances>
```

### fieldItem Format

Always prefixed with `Record.`:

| Pattern | Example | Notes |
|---------|---------|-------|
| `Record.FieldName` | `Record.Name` | Standard field |
| `Record.Custom_Field__c` | `Record.Status__c` | Custom field |
| `Record.Lookup__r.FieldName` | `Record.Account.Name` | Cross-object field (API v56.0+) |
| `Record.OwnerId` | `Record.OwnerId` | System field |

### uiBehavior Values

| Value | Behavior | Notes |
|-------|----------|-------|
| `none` | Default — inherits from field definition | Field is editable if user has FLS and field isn't universally required |
| `required` | Field is required on this page | Overrides field-level metadata for this page only |
| `readonly` | Field is read-only on this page | User can see but not edit, regardless of FLS |

**Important**: Universally required fields (required in the field definition) always remain required regardless of `uiBehavior`. Setting `uiBehavior` to `none` on a universally required field still enforces the requirement.

### conditionalFormatRuleset (API v62.0+)

Dynamic field formatting based on conditions. Available but rarely used in metadata — typically configured via the Lightning App Builder UI.

```xml
<fieldInstanceProperties>
    <name>conditionalFormatRuleset</name>
    <value>{JSON_RULESET}</value>
</fieldInstanceProperties>
```

### Field-Level Visibility Rules

Fields support the same `visibilityRule` pattern as components:

```xml
<itemInstances>
    <fieldInstance>
        <fieldInstanceProperties>
            <name>uiBehavior</name>
            <value>none</value>
        </fieldInstanceProperties>
        <fieldItem>Record.Steps_to_Reproduce__c</fieldItem>
        <identifier>RecordSteps_to_Reproduce__cField</identifier>
        <visibilityRule>
            <criteria>
                <leftValue>{!Record.RecordType.DeveloperName}</leftValue>
                <operator>EQUAL</operator>
                <rightValue>Bug</rightValue>
            </criteria>
        </visibilityRule>
    </fieldInstance>
</itemInstances>
```

## Field Section Component

Groups fields into a labeled, collapsible section with 1-2 columns.

### Complete Field Section Pattern

```xml
<!-- ================================================================ -->
<!-- Step 1: Column 1 field facet                                      -->
<!-- ================================================================ -->
<flexiPageRegions>
    <itemInstances>
        <fieldInstance>
            <fieldInstanceProperties>
                <name>uiBehavior</name>
                <value>required</value>
            </fieldInstanceProperties>
            <fieldItem>Record.Name</fieldItem>
            <identifier>RecordNameField</identifier>
        </fieldInstance>
    </itemInstances>
    <itemInstances>
        <fieldInstance>
            <fieldInstanceProperties>
                <name>uiBehavior</name>
                <value>none</value>
            </fieldInstanceProperties>
            <fieldItem>Record.Status__c</fieldItem>
            <identifier>RecordStatus__cField</identifier>
        </fieldInstance>
    </itemInstances>
    <itemInstances>
        <fieldInstance>
            <fieldInstanceProperties>
                <name>uiBehavior</name>
                <value>none</value>
            </fieldInstanceProperties>
            <fieldItem>Record.Priority__c</fieldItem>
            <identifier>RecordPriority__cField</identifier>
        </fieldInstance>
    </itemInstances>
    <name>Facet-infoCol1</name>
    <type>Facet</type>
</flexiPageRegions>
<!-- ================================================================ -->
<!-- Step 2: Column 2 field facet                                      -->
<!-- ================================================================ -->
<flexiPageRegions>
    <itemInstances>
        <fieldInstance>
            <fieldInstanceProperties>
                <name>uiBehavior</name>
                <value>none</value>
            </fieldInstanceProperties>
            <fieldItem>Record.OwnerId</fieldItem>
            <identifier>RecordOwnerIdField</identifier>
        </fieldInstance>
    </itemInstances>
    <itemInstances>
        <fieldInstance>
            <fieldInstanceProperties>
                <name>uiBehavior</name>
                <value>readonly</value>
            </fieldInstanceProperties>
            <fieldItem>Record.CreatedDate</fieldItem>
            <identifier>RecordCreatedDateField</identifier>
        </fieldInstance>
    </itemInstances>
    <name>Facet-infoCol2</name>
    <type>Facet</type>
</flexiPageRegions>
<!-- ================================================================ -->
<!-- Step 3: Columns container facet                                   -->
<!-- ================================================================ -->
<flexiPageRegions>
    <itemInstances>
        <componentInstance>
            <componentInstanceProperties>
                <name>body</name>
                <value>Facet-infoCol1</value>
            </componentInstanceProperties>
            <componentName>flexipage:column</componentName>
            <identifier>flexipage_column_info1</identifier>
        </componentInstance>
    </itemInstances>
    <itemInstances>
        <componentInstance>
            <componentInstanceProperties>
                <name>body</name>
                <value>Facet-infoCol2</value>
            </componentInstanceProperties>
            <componentName>flexipage:column</componentName>
            <identifier>flexipage_column_info2</identifier>
        </componentInstance>
    </itemInstances>
    <name>Facet-infoColumns</name>
    <type>Facet</type>
</flexiPageRegions>
<!-- ================================================================ -->
<!-- Step 4: Field section component (in a tab content facet or main)   -->
<!-- ================================================================ -->
<componentInstance>
    <componentInstanceProperties>
        <name>columns</name>
        <value>Facet-infoColumns</value>
    </componentInstanceProperties>
    <componentInstanceProperties>
        <name>label</name>
        <value>Information</value>
    </componentInstanceProperties>
    <componentName>flexipage:fieldSection</componentName>
    <identifier>fieldSection_Information</identifier>
</componentInstance>
```

### Single Column Section

For a section with only one column, create just one `flexipage:column` in the columns facet.

### Section-Level Visibility

The entire `flexipage:fieldSection` component can have a `visibilityRule` to show/hide the whole section:

```xml
<componentInstance>
    <componentInstanceProperties>
        <name>columns</name>
        <value>Facet-budgetColumns</value>
    </componentInstanceProperties>
    <componentInstanceProperties>
        <name>label</name>
        <value>Budget Details</value>
    </componentInstanceProperties>
    <componentName>flexipage:fieldSection</componentName>
    <identifier>fieldSection_Budget</identifier>
    <visibilityRule>
        <criteria>
            <leftValue>{!Record.RecordType.DeveloperName}</leftValue>
            <operator>EQUAL</operator>
            <rightValue>Project</rightValue>
        </criteria>
    </visibilityRule>
</componentInstance>
```

## Multiple Sections on One Page

Stack multiple field sections in the same tab content facet for logical grouping:

```xml
<flexiPageRegions>
    <itemInstances>
        <componentInstance>
            <!-- Section 1: General Information -->
            <componentInstanceProperties>
                <name>columns</name>
                <value>Facet-generalColumns</value>
            </componentInstanceProperties>
            <componentInstanceProperties>
                <name>label</name>
                <value>General Information</value>
            </componentInstanceProperties>
            <componentName>flexipage:fieldSection</componentName>
            <identifier>fieldSection_General</identifier>
        </componentInstance>
    </itemInstances>
    <itemInstances>
        <componentInstance>
            <!-- Section 2: Financial Details -->
            <componentInstanceProperties>
                <name>columns</name>
                <value>Facet-financialColumns</value>
            </componentInstanceProperties>
            <componentInstanceProperties>
                <name>label</name>
                <value>Financial Details</value>
            </componentInstanceProperties>
            <componentName>flexipage:fieldSection</componentName>
            <identifier>fieldSection_Financial</identifier>
        </componentInstance>
    </itemInstances>
    <name>Facet-detailTabContent</name>
    <type>Facet</type>
</flexiPageRegions>
```

## Mobile Support

### Record Detail - Mobile Component

On Dynamic Forms pages, add `force:recordDetailPanelMobile` to ensure mobile users see record details. This component renders the page layout on mobile devices that don't yet support Dynamic Forms.

```xml
<itemInstances>
    <componentInstance>
        <componentName>force:recordDetailPanelMobile</componentName>
        <identifier>force_recordDetailPanelMobile</identifier>
    </componentInstance>
</itemInstances>
```

Place this in the main content area or in a dedicated mobile facet with a `{!$Client.FormFactor} EQUAL Small` visibility rule for best results.

### Dynamic Forms on Mobile

As of API v66.0, Dynamic Forms on Mobile is available. When enabled, mobile devices render field sections natively without needing the `recordDetailPanelMobile` fallback. Check the org's settings before deciding which approach to use.

## Save Options (Account, Case, Lead Only)

Save options are configured as a template property when the page type is `RecordPage` and the object is Account, Case, or Lead:

```xml
<template>
    <name>flexipage:recordHomeTemplateDesktop</name>
    <properties>
        <name>saveOptions</name>
        <value>[{"name":"UseDefaultAssignmentRule","value":"APPLY_OPTION_WITHOUT_CHECKBOX_DISPLAY"},{"name":"triggerOtherEmail","value":"SHOW_CHECKBOX_WITH_DEFAULT_ON"}]</value>
    </properties>
</template>
```

### Save Option Values

| Option | Objects | Values |
|--------|---------|--------|
| `UseDefaultAssignmentRule` | Account, Lead, Case | `NONE`, `APPLY_OPTION_WITHOUT_CHECKBOX_DISPLAY`, `SHOW_CHECKBOX_WITH_DEFAULT_OFF`, `SHOW_CHECKBOX_WITH_DEFAULT_ON` |
| `triggerOtherEmail` | Case | `NONE`, `SHOW_CHECKBOX_WITH_DEFAULT_OFF`, `SHOW_CHECKBOX_WITH_DEFAULT_ON` |

## Cross-Object Fields (API v56.0+)

Access fields from related objects through lookup relationships:

```xml
<fieldInstance>
    <fieldInstanceProperties>
        <name>uiBehavior</name>
        <value>readonly</value>
    </fieldInstanceProperties>
    <fieldItem>Record.Account.Industry</fieldItem>
    <identifier>RecordAccountIndustryField</identifier>
</fieldInstance>
```

Cross-object fields are always read-only. The relationship field must be a lookup or master-detail on the page's object.

## Identifier Convention for Dynamic Forms

| Element | Pattern | Example |
|---------|---------|---------|
| Field | `Record{FieldAPI}Field` | `RecordNameField`, `RecordStatus__cField` |
| Field Section | `fieldSection_{SectionLabel}` | `fieldSection_Information` |
| Column | `flexipage_column_{section}{n}` | `flexipage_column_info1` |
| Column facet | `Facet-{section}Col{n}` | `Facet-infoCol1` |
| Columns container facet | `Facet-{section}Columns` | `Facet-infoColumns` |

## Gotchas

1. **Field must exist on the object**: If `fieldItem` references a field that doesn't exist in the org, deployment fails.
2. **No duplicate fields**: Each field can appear only once on a Dynamic Forms page. Duplicate `fieldItem` values cause deployment errors.
3. **Section labels must be unique per page**: Two `fieldSection` components cannot share the same `label` value.
4. **Cross-object field depth**: Maximum 5 relationship spans (same limit as visibility rules).
5. **Create/Edit/Clone modals**: On Dynamic Forms pages, the fields shown in create/edit/clone modals come from the page, not the page layout. Ensure all required fields for record creation are present on the page.
6. **Not all objects support Dynamic Forms**: Check if the object is LWC-enabled. Objects like Campaign, Product, Task are not supported.
