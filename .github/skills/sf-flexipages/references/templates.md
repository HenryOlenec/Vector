# FlexiPage XML Templates

Complete, deployable XML templates for each FlexiPage type. Copy and customize — replace placeholders in `{CURLY_BRACES}` with actual values.

## Template Selection Guide

| Page Type | Template Name | Use When |
|-----------|--------------|----------|
| **RecordPage** | `flexipage:recordHomeTemplateDesktop` | Standard 2-column (main + sidebar) |
| **RecordPage** | `flexipage:recordHomeSingleColTemplateDesktop` | Full-width single column |
| **RecordPage** | `flexipage:recordHomeWithSubheaderTemplateDesktop` | 2-column with subheader region (for Path Assistant) |
| **HomePage** | `home:desktopTemplate` | Home page with main + sidebar |
| **AppPage** | `flexipage:defaultAppHomeTemplate` | Custom app page (single main region) |
| **UtilityBar** | `one:utilityBarTemplateDesktop` | Console utility bar items |

---

## RecordPage — Standard Two-Column with Tabs

The most common pattern: highlights panel header, tabbed main area (Details + Related Lists + Activity), sidebar with chatter.

```xml
<?xml version="1.0" encoding="UTF-8"?>
<FlexiPage xmlns="http://soap.sforce.com/2006/04/metadata">
    <!-- ============================================================ -->
    <!-- HEADER REGION                                                 -->
    <!-- ============================================================ -->
    <flexiPageRegions>
        <itemInstances>
            <componentInstance>
                <componentInstanceProperties>
                    <name>collapsed</name>
                    <value>false</value>
                </componentInstanceProperties>
                <componentInstanceProperties>
                    <name>hideChatterActions</name>
                    <value>false</value>
                </componentInstanceProperties>
                <componentInstanceProperties>
                    <name>numVisibleActions</name>
                    <value>5</value>
                </componentInstanceProperties>
                <componentName>force:highlightsPanel</componentName>
                <identifier>force_highlightsPanel</identifier>
            </componentInstance>
        </itemInstances>
        <name>header</name>
        <type>Region</type>
    </flexiPageRegions>
    <!-- ============================================================ -->
    <!-- FACET: Detail tab content                                     -->
    <!-- ============================================================ -->
    <flexiPageRegions>
        <itemInstances>
            <componentInstance>
                <componentName>force:detailPanel</componentName>
                <identifier>force_detailPanel</identifier>
            </componentInstance>
        </itemInstances>
        <name>Facet-detailTabContent</name>
        <type>Facet</type>
    </flexiPageRegions>
    <!-- ============================================================ -->
    <!-- FACET: Related Lists tab content                               -->
    <!-- ============================================================ -->
    <flexiPageRegions>
        <itemInstances>
            <componentInstance>
                <componentInstanceProperties>
                    <name>relatedListComponentOverride</name>
                    <value>NONE</value>
                </componentInstanceProperties>
                <componentName>force:relatedListContainer</componentName>
                <identifier>force_relatedListContainer</identifier>
            </componentInstance>
        </itemInstances>
        <name>Facet-relatedTabContent</name>
        <type>Facet</type>
    </flexiPageRegions>
    <!-- ============================================================ -->
    <!-- FACET: Activity tab content                                    -->
    <!-- ============================================================ -->
    <flexiPageRegions>
        <itemInstances>
            <componentInstance>
                <componentName>runtime_sales_activities:activityPanel</componentName>
                <identifier>runtime_sales_activities_activityPanel</identifier>
            </componentInstance>
        </itemInstances>
        <name>Facet-activityTabContent</name>
        <type>Facet</type>
    </flexiPageRegions>
    <!-- ============================================================ -->
    <!-- FACET: Tab definitions                                         -->
    <!-- ============================================================ -->
    <flexiPageRegions>
        <itemInstances>
            <componentInstance>
                <componentInstanceProperties>
                    <name>active</name>
                    <value>true</value>
                </componentInstanceProperties>
                <componentInstanceProperties>
                    <name>body</name>
                    <value>Facet-detailTabContent</value>
                </componentInstanceProperties>
                <componentInstanceProperties>
                    <name>title</name>
                    <value>Standard.Tab.detail</value>
                </componentInstanceProperties>
                <componentName>flexipage:tab</componentName>
                <identifier>detailTab</identifier>
            </componentInstance>
        </itemInstances>
        <itemInstances>
            <componentInstance>
                <componentInstanceProperties>
                    <name>body</name>
                    <value>Facet-relatedTabContent</value>
                </componentInstanceProperties>
                <componentInstanceProperties>
                    <name>title</name>
                    <value>Standard.Tab.relatedLists</value>
                </componentInstanceProperties>
                <componentName>flexipage:tab</componentName>
                <identifier>relatedTab</identifier>
            </componentInstance>
        </itemInstances>
        <itemInstances>
            <componentInstance>
                <componentInstanceProperties>
                    <name>body</name>
                    <value>Facet-activityTabContent</value>
                </componentInstanceProperties>
                <componentInstanceProperties>
                    <name>title</name>
                    <value>Standard.Tab.activity</value>
                </componentInstanceProperties>
                <componentName>flexipage:tab</componentName>
                <identifier>activityTab</identifier>
            </componentInstance>
        </itemInstances>
        <name>Facet-tabs</name>
        <type>Facet</type>
    </flexiPageRegions>
    <!-- ============================================================ -->
    <!-- MAIN REGION: Tabset                                            -->
    <!-- ============================================================ -->
    <flexiPageRegions>
        <itemInstances>
            <componentInstance>
                <componentInstanceProperties>
                    <name>tabs</name>
                    <value>Facet-tabs</value>
                </componentInstanceProperties>
                <componentName>flexipage:tabset</componentName>
                <identifier>flexipage_tabset</identifier>
            </componentInstance>
        </itemInstances>
        <name>main</name>
        <type>Region</type>
    </flexiPageRegions>
    <!-- ============================================================ -->
    <!-- SIDEBAR REGION                                                 -->
    <!-- ============================================================ -->
    <flexiPageRegions>
        <itemInstances>
            <componentInstance>
                <componentName>forceChatter:recordFeedContainer</componentName>
                <identifier>forceChatter_recordFeedContainer</identifier>
            </componentInstance>
        </itemInstances>
        <name>sidebar</name>
        <type>Region</type>
    </flexiPageRegions>
    <masterLabel>{PAGE_LABEL}</masterLabel>
    <sobjectType>{OBJECT_API_NAME}</sobjectType>
    <template>
        <name>flexipage:recordHomeTemplateDesktop</name>
    </template>
    <type>RecordPage</type>
</FlexiPage>
```

---

## RecordPage — With Subheader (Path Assistant)

Adds a `subheader` region between header and main for the Path Assistant component.

```xml
<?xml version="1.0" encoding="UTF-8"?>
<FlexiPage xmlns="http://soap.sforce.com/2006/04/metadata">
    <flexiPageRegions>
        <itemInstances>
            <componentInstance>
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
        </itemInstances>
        <name>header</name>
        <type>Region</type>
    </flexiPageRegions>
    <flexiPageRegions>
        <itemInstances>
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
        </itemInstances>
        <name>subheader</name>
        <type>Region</type>
    </flexiPageRegions>
    <!-- ... main/sidebar/facets same as standard template ... -->
    <masterLabel>{PAGE_LABEL}</masterLabel>
    <sobjectType>{OBJECT_API_NAME}</sobjectType>
    <template>
        <name>flexipage:recordHomeWithSubheaderTemplateDesktop</name>
    </template>
    <type>RecordPage</type>
</FlexiPage>
```

---

## RecordPage — Full-Width Single Column

No sidebar. Used for data-heavy pages that need maximum horizontal space.

```xml
<?xml version="1.0" encoding="UTF-8"?>
<FlexiPage xmlns="http://soap.sforce.com/2006/04/metadata">
    <flexiPageRegions>
        <itemInstances>
            <componentInstance>
                <componentInstanceProperties>
                    <name>collapsed</name>
                    <value>false</value>
                </componentInstanceProperties>
                <componentInstanceProperties>
                    <name>numVisibleActions</name>
                    <value>10</value>
                </componentInstanceProperties>
                <componentName>force:highlightsPanel</componentName>
                <identifier>force_highlightsPanel</identifier>
            </componentInstance>
        </itemInstances>
        <name>header</name>
        <type>Region</type>
    </flexiPageRegions>
    <!-- FACET: Tab content facets go here (same pattern as 2-column) -->
    <!-- ... -->
    <!-- MAIN REGION: leftcol is the single column -->
    <flexiPageRegions>
        <itemInstances>
            <componentInstance>
                <componentInstanceProperties>
                    <name>tabs</name>
                    <value>Facet-tabs</value>
                </componentInstanceProperties>
                <componentName>flexipage:tabset</componentName>
                <identifier>flexipage_tabset</identifier>
            </componentInstance>
        </itemInstances>
        <name>leftcol</name>
        <type>Region</type>
    </flexiPageRegions>
    <masterLabel>{PAGE_LABEL}</masterLabel>
    <sobjectType>{OBJECT_API_NAME}</sobjectType>
    <template>
        <name>flexipage:recordHomeSingleColTemplateDesktop</name>
    </template>
    <type>RecordPage</type>
</FlexiPage>
```

**Note**: The single-column template uses `leftcol` as the main region name instead of `main`.

---

## RecordPage — Dynamic Forms with Field Sections

Uses `FieldInstance` and `fieldSection` components instead of `force:detailPanel`. See [dynamic-forms.md](./dynamic-forms.md) for complete field-level patterns.

```xml
<?xml version="1.0" encoding="UTF-8"?>
<FlexiPage xmlns="http://soap.sforce.com/2006/04/metadata">
    <flexiPageRegions>
        <itemInstances>
            <componentInstance>
                <componentName>force:highlightsPanel</componentName>
                <identifier>force_highlightsPanel</identifier>
            </componentInstance>
        </itemInstances>
        <name>header</name>
        <type>Region</type>
    </flexiPageRegions>
    <!-- ============================================================ -->
    <!-- FACET: Column 1 fields                                        -->
    <!-- ============================================================ -->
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
        <name>Facet-col1-fields</name>
        <type>Facet</type>
    </flexiPageRegions>
    <!-- ============================================================ -->
    <!-- FACET: Column 2 fields                                        -->
    <!-- ============================================================ -->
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
        <name>Facet-col2-fields</name>
        <type>Facet</type>
    </flexiPageRegions>
    <!-- ============================================================ -->
    <!-- FACET: Columns container                                       -->
    <!-- ============================================================ -->
    <flexiPageRegions>
        <itemInstances>
            <componentInstance>
                <componentInstanceProperties>
                    <name>body</name>
                    <value>Facet-col1-fields</value>
                </componentInstanceProperties>
                <componentName>flexipage:column</componentName>
                <identifier>flexipage_column1</identifier>
            </componentInstance>
        </itemInstances>
        <itemInstances>
            <componentInstance>
                <componentInstanceProperties>
                    <name>body</name>
                    <value>Facet-col2-fields</value>
                </componentInstanceProperties>
                <componentName>flexipage:column</componentName>
                <identifier>flexipage_column2</identifier>
            </componentInstance>
        </itemInstances>
        <name>Facet-section-columns</name>
        <type>Facet</type>
    </flexiPageRegions>
    <!-- ============================================================ -->
    <!-- FACET: Detail tab with field section                           -->
    <!-- ============================================================ -->
    <flexiPageRegions>
        <itemInstances>
            <componentInstance>
                <componentInstanceProperties>
                    <name>columns</name>
                    <value>Facet-section-columns</value>
                </componentInstanceProperties>
                <componentInstanceProperties>
                    <name>label</name>
                    <value>Information</value>
                </componentInstanceProperties>
                <componentName>flexipage:fieldSection</componentName>
                <identifier>fieldSection_Information</identifier>
            </componentInstance>
        </itemInstances>
        <name>Facet-detailTabContent</name>
        <type>Facet</type>
    </flexiPageRegions>
    <!-- ... tab definitions, main region, sidebar same as standard ... -->
    <masterLabel>{PAGE_LABEL}</masterLabel>
    <sobjectType>{OBJECT_API_NAME}</sobjectType>
    <template>
        <name>flexipage:recordHomeTemplateDesktop</name>
    </template>
    <type>RecordPage</type>
</FlexiPage>
```

---

## HomePage — Tabbed Dashboard Page

Home page with tabs containing embedded dashboards, report charts, and approval cards.

```xml
<?xml version="1.0" encoding="UTF-8"?>
<FlexiPage xmlns="http://soap.sforce.com/2006/04/metadata">
    <!-- ============================================================ -->
    <!-- FACET: Dashboard tab content                                   -->
    <!-- ============================================================ -->
    <flexiPageRegions>
        <itemInstances>
            <componentInstance>
                <componentInstanceProperties>
                    <name>dashboardName</name>
                    <value>{DASHBOARD_ID_OR_NAME}</value>
                </componentInstanceProperties>
                <componentInstanceProperties>
                    <name>hideOnError</name>
                    <value>true</value>
                </componentInstanceProperties>
                <componentName>desktopDashboards:embeddedDashboard</componentName>
                <identifier>desktopDashboards_embeddedDashboard</identifier>
            </componentInstance>
        </itemInstances>
        <name>Facet-dashboardContent</name>
        <type>Facet</type>
    </flexiPageRegions>
    <!-- ============================================================ -->
    <!-- FACET: Reports tab content                                     -->
    <!-- ============================================================ -->
    <flexiPageRegions>
        <itemInstances>
            <componentInstance>
                <componentInstanceProperties>
                    <name>reportName</name>
                    <value>{REPORT_UNIQUE_NAME}</value>
                </componentInstanceProperties>
                <componentInstanceProperties>
                    <name>cacheAge</name>
                    <value>1440</value>
                </componentInstanceProperties>
                <componentInstanceProperties>
                    <name>showRefreshButton</name>
                    <value>true</value>
                </componentInstanceProperties>
                <componentName>flexipage:reportChart</componentName>
                <identifier>flexipage_reportChart</identifier>
            </componentInstance>
        </itemInstances>
        <name>Facet-reportsContent</name>
        <type>Facet</type>
    </flexiPageRegions>
    <!-- ============================================================ -->
    <!-- FACET: Tab definitions                                         -->
    <!-- ============================================================ -->
    <flexiPageRegions>
        <itemInstances>
            <componentInstance>
                <componentInstanceProperties>
                    <name>active</name>
                    <value>true</value>
                </componentInstanceProperties>
                <componentInstanceProperties>
                    <name>body</name>
                    <value>Facet-dashboardContent</value>
                </componentInstanceProperties>
                <componentInstanceProperties>
                    <name>title</name>
                    <value>{TAB_LABEL_1}</value>
                </componentInstanceProperties>
                <componentName>flexipage:tab</componentName>
                <identifier>flexipage_tab_dashboard</identifier>
            </componentInstance>
        </itemInstances>
        <itemInstances>
            <componentInstance>
                <componentInstanceProperties>
                    <name>body</name>
                    <value>Facet-reportsContent</value>
                </componentInstanceProperties>
                <componentInstanceProperties>
                    <name>title</name>
                    <value>{TAB_LABEL_2}</value>
                </componentInstanceProperties>
                <componentName>flexipage:tab</componentName>
                <identifier>flexipage_tab_reports</identifier>
            </componentInstance>
        </itemInstances>
        <name>Facet-homeTabs</name>
        <type>Facet</type>
    </flexiPageRegions>
    <!-- ============================================================ -->
    <!-- MAIN REGION                                                    -->
    <!-- ============================================================ -->
    <flexiPageRegions>
        <itemInstances>
            <componentInstance>
                <componentInstanceProperties>
                    <name>tabs</name>
                    <value>Facet-homeTabs</value>
                </componentInstanceProperties>
                <componentName>flexipage:tabset</componentName>
                <identifier>flexipage_tabset</identifier>
            </componentInstance>
        </itemInstances>
        <name>main</name>
        <type>Region</type>
    </flexiPageRegions>
    <!-- ============================================================ -->
    <!-- SIDEBAR REGION                                                 -->
    <!-- ============================================================ -->
    <flexiPageRegions>
        <itemInstances>
            <componentInstance>
                <componentName>runtime_approval_process:pendingApprovalCard</componentName>
                <identifier>runtime_approval_process_pendingApprovalCard</identifier>
            </componentInstance>
        </itemInstances>
        <name>sidebar</name>
        <type>Region</type>
    </flexiPageRegions>
    <masterLabel>{PAGE_LABEL}</masterLabel>
    <template>
        <name>home:desktopTemplate</name>
    </template>
    <type>HomePage</type>
</FlexiPage>
```

---

## AppPage — Full-Width Custom Application

Single-region app page with custom LWC or managed package components.

```xml
<?xml version="1.0" encoding="UTF-8"?>
<FlexiPage xmlns="http://soap.sforce.com/2006/04/metadata">
    <flexiPageRegions>
        <itemInstances>
            <componentInstance>
                <componentName>{LWC_COMPONENT_NAME}</componentName>
                <identifier>c_{LWC_COMPONENT_NAME}</identifier>
            </componentInstance>
        </itemInstances>
        <name>main</name>
        <type>Region</type>
    </flexiPageRegions>
    <masterLabel>{PAGE_LABEL}</masterLabel>
    <template>
        <name>flexipage:defaultAppHomeTemplate</name>
    </template>
    <type>AppPage</type>
</FlexiPage>
```

---

## UtilityBar — Console Utility Items

Utility bar with items that open as popovers from the bottom bar.

```xml
<?xml version="1.0" encoding="UTF-8"?>
<FlexiPage xmlns="http://soap.sforce.com/2006/04/metadata">
    <flexiPageRegions>
        <itemInstances>
            <componentInstance>
                <componentInstanceProperties>
                    <name>eager</name>
                    <type>decorator</type>
                    <value>false</value>
                </componentInstanceProperties>
                <componentInstanceProperties>
                    <name>height</name>
                    <type>decorator</type>
                    <value>480</value>
                </componentInstanceProperties>
                <componentInstanceProperties>
                    <name>icon</name>
                    <type>decorator</type>
                    <value>custom:custom18</value>
                </componentInstanceProperties>
                <componentInstanceProperties>
                    <name>label</name>
                    <type>decorator</type>
                    <value>{UTILITY_LABEL}</value>
                </componentInstanceProperties>
                <componentInstanceProperties>
                    <name>scrollable</name>
                    <type>decorator</type>
                    <value>true</value>
                </componentInstanceProperties>
                <componentInstanceProperties>
                    <name>width</name>
                    <type>decorator</type>
                    <value>340</value>
                </componentInstanceProperties>
                <!-- Component-specific properties (no decorator type) -->
                <componentInstanceProperties>
                    <name>{COMPONENT_PROPERTY}</name>
                    <value>{PROPERTY_VALUE}</value>
                </componentInstanceProperties>
                <componentName>{COMPONENT_NAME}</componentName>
                <identifier>{COMPONENT_IDENTIFIER}</identifier>
            </componentInstance>
        </itemInstances>
        <!-- Additional utility items go here as more <itemInstances> -->
        <name>utilityItems</name>
        <type>Region</type>
    </flexiPageRegions>
    <flexiPageRegions>
        <name>backgroundComponents</name>
        <type>Background</type>
    </flexiPageRegions>
    <masterLabel>{PAGE_LABEL}</masterLabel>
    <template>
        <name>one:utilityBarTemplateDesktop</name>
        <properties>
            <name>isLeftAligned</name>
            <value>true</value>
        </properties>
    </template>
    <type>UtilityBar</type>
</FlexiPage>
```

### Decorator Properties for Utility Items

Every component in the `utilityItems` region supports these decorator properties:

| Property | Type | Values | Notes |
|----------|------|--------|-------|
| `eager` | decorator | `true` / `false` | Pre-load component before user opens it |
| `height` | decorator | Integer (pixels) | Popover height (default: 480) |
| `width` | decorator | Integer (pixels) | Popover width (default: 340) |
| `icon` | decorator | SLDS icon name | e.g. `custom:custom18`, `utility:clock`, `fallback` |
| `label` | decorator | String | Label shown on the utility bar button |
| `scrollable` | decorator | `true` / `false` | Enable scrolling within the popover |

---

## Adding a Custom Tab to Any Template

To add a custom tab to an existing template, create two elements:

1. **A content facet** with the tab's components:

```xml
<flexiPageRegions>
    <itemInstances>
        <componentInstance>
            <!-- Your component(s) here -->
            <componentName>{COMPONENT_NAME}</componentName>
            <identifier>{IDENTIFIER}</identifier>
        </componentInstance>
    </itemInstances>
    <name>Facet-{TAB_SLUG}Content</name>
    <type>Facet</type>
</flexiPageRegions>
```

2. **A tab definition** added as an `<itemInstances>` inside the tabs facet:

```xml
<itemInstances>
    <componentInstance>
        <componentInstanceProperties>
            <name>body</name>
            <value>Facet-{TAB_SLUG}Content</value>
        </componentInstanceProperties>
        <componentInstanceProperties>
            <name>title</name>
            <value>{Custom Tab Label}</value>
        </componentInstanceProperties>
        <componentName>flexipage:tab</componentName>
        <identifier>customTab_{TAB_SLUG}</identifier>
    </componentInstance>
</itemInstances>
```

---

## File Naming Convention

FlexiPage files are stored at:

```
force-app/main/default/flexipages/{API_Name}.flexipage-meta.xml
```

The API name is derived from the `masterLabel`:
- Spaces → underscores
- Special characters removed
- Must be unique across the org

Example: `masterLabel` = "Work Item Record Page" → file = `Work_Item_Record_Page.flexipage-meta.xml`
