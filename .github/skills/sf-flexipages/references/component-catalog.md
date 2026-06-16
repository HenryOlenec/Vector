# FlexiPage Component Catalog

Reference for all standard components available in Lightning App Builder / FlexiPage metadata. Each entry lists the `componentName`, configurable properties, value types, and usage notes.

## Property Value Types

| Type | XML Pattern | Notes |
|------|-------------|-------|
| **Scalar** | `<value>string</value>` | String, boolean, number — all serialized as strings |
| **Decorator** | `<type>decorator</type>` | Applied to component wrapper (height, width, label, icon). UtilityBar only |
| **Array** | `<valueList><valueListItems><value>...</value></valueListItems></valueList>` | API v49.0+. Older: comma-separated `<value>` |
| **Facet ref** | `<value>Facet-UUID</value>` | References another `flexiPageRegions` by name |

## System Components

### force:highlightsPanel

Record page header — compact layout fields, action buttons, record type badge.

| Property | Type | Values | Notes |
|----------|------|--------|-------|
| `actionNames` | Array (valueList) | Action API names: `Edit`, `Delete`, `Clone`, `PrintableListView`, custom quick actions | Each `valueListItems` can have its own `visibilityRule` |
| `collapsed` | Scalar | `true` / `false` | Collapse highlights area on load |
| `hideChatterActions` | Scalar | `true` / `false` | Hide Follow/Unfollow buttons |
| `numVisibleActions` | Scalar | Integer (e.g. `3`, `5`, `10`) | Actions visible before overflow menu |

```xml
<componentInstance>
    <componentInstanceProperties>
        <name>actionNames</name>
        <valueList>
            <valueListItems>
                <value>Edit</value>
            </valueListItems>
            <valueListItems>
                <value>Delete</value>
            </valueListItems>
            <valueListItems>
                <value>Custom_Quick_Action</value>
                <visibilityRule>
                    <criteria>
                        <leftValue>{!Record.RecordType.DeveloperName}</leftValue>
                        <operator>EQUAL</operator>
                        <rightValue>Bug</rightValue>
                    </criteria>
                </visibilityRule>
            </valueListItems>
        </valueList>
    </componentInstanceProperties>
    <componentInstanceProperties>
        <name>collapsed</name>
        <value>false</value>
    </componentInstanceProperties>
    <componentInstanceProperties>
        <name>numVisibleActions</name>
        <value>5</value>
    </componentInstanceProperties>
    <componentName>force:highlightsPanel</componentName>
    <identifier>force_highlightsPanel</identifier>
</componentInstance>
```

### force:detailPanel

Standard record detail — renders the page layout's detail section. No configurable properties. Replaced by Dynamic Forms field sections on migrated pages.

```xml
<componentInstance>
    <componentName>force:detailPanel</componentName>
    <identifier>force_detailPanel</identifier>
</componentInstance>
```

### force:recordDetailPanelMobile

Mobile-specific record detail panel for Dynamic Forms pages. Use alongside field sections to ensure mobile users see record details.

```xml
<componentInstance>
    <componentName>force:recordDetailPanelMobile</componentName>
    <identifier>force_recordDetailPanelMobile</identifier>
</componentInstance>
```

### force:relatedListContainer

All related lists for the record, auto-populated from page layout.

| Property | Type | Values | Notes |
|----------|------|--------|-------|
| `relatedListComponentOverride` | Scalar | `NONE`, `ADVGRID` | `ADVGRID` = Enhanced Related Lists (Spring '23+) |

```xml
<componentInstance>
    <componentInstanceProperties>
        <name>relatedListComponentOverride</name>
        <value>NONE</value>
    </componentInstanceProperties>
    <componentName>force:relatedListContainer</componentName>
    <identifier>force_relatedListContainer</identifier>
</componentInstance>
```

### force:relatedListSingleContainer

Single related list with explicit control over display.

| Property | Type | Values | Notes |
|----------|------|--------|-------|
| `parentFieldApiName` | Scalar | `Object__c.Field__c` or `Object__c.Id` | Use `Id` for no parent; use `Object__c.LookupField__c` for parent filtering |
| `relatedListApiName` | Scalar | Relationship name (e.g. `Contacts`, `Custom_Children__r`) | API name of the related list |
| `relatedListComponentOverride` | Scalar | `NONE`, `ADVGRID` | Enhanced Related Lists |
| `rowsToDisplay` | Scalar | Integer (e.g. `5`, `10`) | Visible rows before "View All" |
| `showActionBar` | Scalar | `true` / `false` | Show New/Filter actions |
| `label` | Scalar | Display label | Override default related list label |

```xml
<componentInstance>
    <componentInstanceProperties>
        <name>parentFieldApiName</name>
        <value>Work_Item__c.Id</value>
    </componentInstanceProperties>
    <componentInstanceProperties>
        <name>relatedListApiName</name>
        <value>Child_Work_Items__r</value>
    </componentInstanceProperties>
    <componentInstanceProperties>
        <name>rowsToDisplay</name>
        <value>10</value>
    </componentInstanceProperties>
    <componentInstanceProperties>
        <name>showActionBar</name>
        <value>true</value>
    </componentInstanceProperties>
    <componentName>force:relatedListSingleContainer</componentName>
    <identifier>force_relatedListSingleContainer</identifier>
</componentInstance>
```

### lst:dynamicRelatedList

Dynamic related list — filter and display related records with custom criteria.

| Property | Type | Values | Notes |
|----------|------|--------|-------|
| `actionNames` | Array | Quick action API names | Actions available on the list |
| `columns` | Array | Field API names | Columns to display |
| `customFilters` | Array | Filter expressions | Filter criteria for list |
| `lookupFieldName` | Scalar | Field API name | Lookup field linking child to parent |
| `maxRecordsToDisplay` | Scalar | Integer | Max rows |
| `relatedListApiName` | Scalar | Relationship name | Related list API name |
| `showActionBar` | Scalar | `true` / `false` | Show list actions |
| `sortFieldName` | Scalar | Field API name | Sort column |
| `sortOrder` | Scalar | `ASC` / `DESC` | Sort direction |

### runtime_sales_pathassistant:pathAssistant

Sales Path — guided selling steps for opportunity stages or custom picklist paths.

| Property | Type | Values | Notes |
|----------|------|--------|-------|
| `hideUpdateButton` | Scalar | `true` / `false` | Hide the "Mark as Current Stage" button |
| `variant` | Scalar | `linear` / `non-linear` | Linear = strict progression |

```xml
<componentInstance>
    <componentInstanceProperties>
        <name>hideUpdateButton</name>
        <value>false</value>
    </componentInstanceProperties>
    <componentInstanceProperties>
        <name>variant</name>
        <value>linear</value>
    </componentInstanceProperties>
    <componentName>runtime_sales_pathassistant:pathAssistant</componentName>
    <identifier>runtime_sales_pathassistant_pathAssistant</identifier>
</componentInstance>
```

### runtime_sales_activities:activityPanel

Activity timeline — shows tasks, events, emails, calls in chronological order.

```xml
<componentInstance>
    <componentName>runtime_sales_activities:activityPanel</componentName>
    <identifier>runtime_sales_activities_activityPanel</identifier>
</componentInstance>
```

### runtime_approval_process:pendingApprovalCard

Pending approval requests card — shows approvals awaiting action.

```xml
<componentInstance>
    <componentName>runtime_approval_process:pendingApprovalCard</componentName>
    <identifier>runtime_approval_process_pendingApprovalCard</identifier>
</componentInstance>
```

### forceChatter:recordFeedContainer

Chatter feed for the current record.

```xml
<componentInstance>
    <componentName>forceChatter:recordFeedContainer</componentName>
    <identifier>forceChatter_recordFeedContainer</identifier>
</componentInstance>
```

### console:relatedRecord

Related record detail — inline display of a related record via lookup field. Common in console apps.

| Property | Type | Values | Notes |
|----------|------|--------|-------|
| `lookupFieldName` | Scalar | Field API name | The lookup/master-detail field to follow |
| `createQuickActionName` | Scalar | Quick action API name | Action to create the related record if none exists |
| `updateQuickActionName` | Scalar | `Object.QuickAction` | Action to update the related record |

```xml
<componentInstance>
    <componentInstanceProperties>
        <name>lookupFieldName</name>
        <value>Billing_Configuration__c</value>
    </componentInstanceProperties>
    <componentInstanceProperties>
        <name>createQuickActionName</name>
        <value>New_Billing_Config</value>
    </componentInstanceProperties>
    <componentInstanceProperties>
        <name>updateQuickActionName</name>
        <value>Billing_Configuration__c.Update_Billing_Config</value>
    </componentInstanceProperties>
    <componentName>console:relatedRecord</componentName>
    <identifier>console_relatedRecord</identifier>
</componentInstance>
```

### console:history

Console navigation history — list of recently visited records. No properties.

```xml
<componentInstance>
    <componentName>console:history</componentName>
    <identifier>console_history</identifier>
</componentInstance>
```

## FlexiPage Layout Components

### flexipage:tabset

Container for tabs. References a Facet containing `flexipage:tab` instances.

| Property | Type | Values | Notes |
|----------|------|--------|-------|
| `tabs` | Scalar (Facet ref) | Facet name | References the facet containing tab definitions |

```xml
<componentInstance>
    <componentInstanceProperties>
        <name>tabs</name>
        <value>Facet-tabs-container</value>
    </componentInstanceProperties>
    <componentName>flexipage:tabset</componentName>
    <identifier>flexipage_tabset</identifier>
</componentInstance>
```

### flexipage:tab

Individual tab definition inside a tabset facet.

| Property | Type | Values | Notes |
|----------|------|--------|-------|
| `title` | Scalar | Display label or `Standard.Tab.*` value | See standard tab names below |
| `body` | Scalar (Facet ref) | Facet name | References the facet containing tab content |
| `active` | Scalar | `true` / `false` | Default active tab (only one per tabset) |

**Standard Tab Titles** (system-defined, use instead of custom labels):
- `Standard.Tab.detail` — "Details"
- `Standard.Tab.relatedLists` — "Related"
- `Standard.Tab.activity` — "Activity"
- `Standard.Tab.collaborate` — "Collaborate"  
- `Standard.Tab.feed` — "Feed"
- `Standard.Tab.preview` — "Preview"

```xml
<componentInstance>
    <componentInstanceProperties>
        <name>active</name>
        <value>true</value>
    </componentInstanceProperties>
    <componentInstanceProperties>
        <name>body</name>
        <value>Facet-detail-content</value>
    </componentInstanceProperties>
    <componentInstanceProperties>
        <name>title</name>
        <value>Standard.Tab.detail</value>
    </componentInstanceProperties>
    <componentName>flexipage:tab</componentName>
    <identifier>detailTab</identifier>
</componentInstance>
```

### flexipage:fieldSection

Dynamic Forms field grouping — contains columns of fields. Only on Dynamic Forms-enabled RecordPages.

| Property | Type | Values | Notes |
|----------|------|--------|-------|
| `columns` | Scalar (Facet ref) | Facet name | References a facet containing `flexipage:column` components |
| `label` | Scalar | Display label | Section header. Supports `{!$Label.customLabelName}` |
| `alignFields` | Scalar | `true` / `false` | Align fields horizontally across columns (API v62.0+) |

```xml
<componentInstance>
    <componentInstanceProperties>
        <name>columns</name>
        <value>Facet-section-columns</value>
    </componentInstanceProperties>
    <componentInstanceProperties>
        <name>label</name>
        <value>Contact Information</value>
    </componentInstanceProperties>
    <componentName>flexipage:fieldSection</componentName>
    <identifier>fieldSection_ContactInfo</identifier>
</componentInstance>
```

### flexipage:column

Column within a `flexipage:fieldSection`. Contains `FieldInstance` items.

| Property | Type | Values | Notes |
|----------|------|--------|-------|
| `body` | Scalar (Facet ref) | Facet name | References a facet containing field instances |

```xml
<componentInstance>
    <componentInstanceProperties>
        <name>body</name>
        <value>Facet-column1-fields</value>
    </componentInstanceProperties>
    <componentName>flexipage:column</componentName>
    <identifier>flexipage_column1</identifier>
</componentInstance>
```

### flexipage:richText

Static or conditional rich text / HTML block.

| Property | Type | Values | Notes |
|----------|------|--------|-------|
| `richTextValue` | Scalar | HTML string (XML-entity-encoded) | `<` → `&lt;`, `>` → `&gt;`, `"` → `&quot;` |
| `decorate` | Scalar | `true` / `false` | Wrap in SLDS card styling |

**Critical**: HTML content must be XML-entity-encoded. All `<`, `>`, `"`, `&` characters in HTML must use XML entities.

```xml
<componentInstance>
    <componentInstanceProperties>
        <name>decorate</name>
        <value>true</value>
    </componentInstanceProperties>
    <componentInstanceProperties>
        <name>richTextValue</name>
        <value>&lt;p&gt;&lt;strong style=&quot;color:red;&quot;&gt;WARNING:&lt;/strong&gt; This record requires attention.&lt;/p&gt;</value>
    </componentInstanceProperties>
    <componentName>flexipage:richText</componentName>
    <identifier>flexipage_richText_warning</identifier>
    <visibilityRule>
        <criteria>
            <leftValue>{!Record.Status__c}</leftValue>
            <operator>EQUAL</operator>
            <rightValue>Needs Review</rightValue>
        </criteria>
    </visibilityRule>
</componentInstance>
```

### flexipage:reportChart

Embedded report chart — renders a Salesforce report as a chart.

| Property | Type | Values | Notes |
|----------|------|--------|-------|
| `reportName` | Scalar | Report unique name | Must exist in org |
| `label` | Scalar | Display label | Override chart title |
| `cacheAge` | Scalar | Integer (minutes) | How long to cache (e.g. `60`, `1440`) |
| `showRefreshButton` | Scalar | `true` / `false` | Show manual refresh |
| `reportFilter` | Scalar | Filter field API name | Field to filter by current record ID |

```xml
<componentInstance>
    <componentInstanceProperties>
        <name>reportName</name>
        <value>Project_Hour_Burn_Report</value>
    </componentInstanceProperties>
    <componentInstanceProperties>
        <name>reportFilter</name>
        <value>FK_CUSTENT_ID</value>
    </componentInstanceProperties>
    <componentInstanceProperties>
        <name>cacheAge</name>
        <value>60</value>
    </componentInstanceProperties>
    <componentInstanceProperties>
        <name>showRefreshButton</name>
        <value>true</value>
    </componentInstanceProperties>
    <componentName>flexipage:reportChart</componentName>
    <identifier>flexipage_reportChart_hourBurn</identifier>
</componentInstance>
```

### flexipage:filterListCard

Filtered list view card — displays a list view inline on the page.

| Property | Type | Values | Notes |
|----------|------|--------|-------|
| `entityName` | Scalar | Object API name | Object to query |
| `filterName` | Scalar | List view API name | Which list view to display |
| `pageSize` | Scalar | Integer | Records per page |
| `hideActionBar` | Scalar | `true` / `false` | Hide list actions |
| `enableInlineEdit` | Scalar | `true` / `false` | Allow inline editing |

### flexipage:recentItems

Recent items component — shows recently viewed records.

| Property | Type | Values | Notes |
|----------|------|--------|-------|
| `entityNames` | Array (valueList) | Object API names | Which objects to show recent items for |
| `maxRecords` | Scalar | Integer | Max records to display |

### flexipage:visualforcePage

Embedded Visualforce page within a Lightning page.

| Property | Type | Values | Notes |
|----------|------|--------|-------|
| `pageName` | Scalar | VF page name | API name of the Visualforce page |
| `height` | Scalar | Integer (pixels) | iframe height |
| `showLabel` | Scalar | `true` / `false` | Show component label |
| `label` | Scalar | Display label | Component header text |

```xml
<componentInstance>
    <componentInstanceProperties>
        <name>pageName</name>
        <value>InvoicePDF</value>
    </componentInstanceProperties>
    <componentInstanceProperties>
        <name>height</name>
        <value>600</value>
    </componentInstanceProperties>
    <componentName>flexipage:visualforcePage</componentName>
    <identifier>flexipage_visualforcePage_invoice</identifier>
</componentInstance>
```

## Dashboard Components

### desktopDashboards:embeddedDashboard

Embedded Salesforce dashboard.

| Property | Type | Values | Notes |
|----------|------|--------|-------|
| `dashboardName` | Scalar | Dashboard ID or unique name | Reference to dashboard |
| `hideOnError` | Scalar | `true` / `false` | Suppress error display if dashboard fails to load |

```xml
<componentInstance>
    <componentInstanceProperties>
        <name>dashboardName</name>
        <value>Key_Metrics_Dashboard</value>
    </componentInstanceProperties>
    <componentInstanceProperties>
        <name>hideOnError</name>
        <value>true</value>
    </componentInstanceProperties>
    <componentName>desktopDashboards:embeddedDashboard</componentName>
    <identifier>desktopDashboards_embeddedDashboard</identifier>
</componentInstance>
```

## Custom LWC / Aura Components

Custom components use their component name directly. LWC components from the default namespace use the component name without a prefix; the identifier is prefixed with `c_`.

### LWC (Default Namespace)

```xml
<componentInstance>
    <componentInstanceProperties>
        <name>someProperty</name>
        <value>propertyValue</value>
    </componentInstanceProperties>
    <componentName>myCustomComponent</componentName>
    <identifier>c_myCustomComponent</identifier>
</componentInstance>
```

### Aura (Default Namespace)

```xml
<componentInstance>
    <componentName>c:myAuraComponent</componentName>
    <identifier>c_myAuraComponent</identifier>
</componentInstance>
```

### Managed Package Components

Package components use the namespace prefix:

```xml
<componentInstance>
    <componentName>apollo:QuickTimeEntry</componentName>
    <identifier>apollo_QuickTimeEntry</identifier>
</componentInstance>
```

## Identifier Naming Conventions

Identifiers must be unique within the page (max 120 characters). Follow these patterns:

| Component Type | Pattern | Example |
|----------------|---------|---------|
| System components | `namespace_componentName` | `force_highlightsPanel` |
| Duplicate system | `namespace_componentName2` | `force_relatedListSingleContainer2` |
| Tabs | Descriptive slug | `detailTab`, `activityTab`, `customTab_Billing` |
| Facets (region names) | `Facet-{UUID}` or descriptive | `Facet-a1b2c3d4-...`, `detailTabContent` |
| Fields (Dynamic Forms) | `Record{FieldName}Field` | `RecordNameField`, `RecordStatus__cField` |
| Custom LWC | `c_componentName` | `c_myCustomWidget` |
| Rich text | `flexipage_richText_purpose` | `flexipage_richText_warning` |
