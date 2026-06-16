# FlexiPage Visibility Rules

Complete reference for conditional component and field visibility using `UiFormulaRule` and `UiFormulaCriterion`. Available in API version 41.0+ for components, 49.0+ for Dynamic Forms fields.

## Structure

A visibility rule is a `<visibilityRule>` element inside a `<componentInstance>` or `<fieldInstance>`:

```xml
<visibilityRule>
    <booleanFilter>1 AND 2</booleanFilter>  <!-- Optional: logic between criteria -->
    <criteria>                                <!-- One or more criteria -->
        <leftValue>{!Record.Status__c}</leftValue>
        <operator>EQUAL</operator>
        <rightValue>Active</rightValue>
    </criteria>
    <criteria>
        <leftValue>{!$User.Profile.Name}</leftValue>
        <operator>EQUAL</operator>
        <rightValue>System Administrator</rightValue>
    </criteria>
</visibilityRule>
```

**Evaluation**: If the rule evaluates to `true`, the component/field displays. If `false`, it is hidden. If no `visibilityRule` is present, the component always displays.

**Client-side only**: Visibility rules are evaluated in the browser after the page loads. They do not prevent data from being sent to the client — they only control rendering.

## Context Variables (leftValue)

| Expression | Scope | Description | Example |
|------------|-------|-------------|---------|
| `{!Record.FieldName}` | Record pages | Current record field value | `{!Record.Status__c}` |
| `{!Record.Lookup__r.FieldName}` | Record pages | Related record field (max 5 spans) | `{!Record.Account.Name}` |
| `{!Record.RecordType.DeveloperName}` | Record pages | Record type developer name | `{!Record.RecordType.DeveloperName}` |
| `{!$User.FieldName}` | All pages | Current user field | `{!$User.LastName}` |
| `{!$User.Profile.Name}` | All pages | User's profile name | `{!$User.Profile.Name}` |
| `{!$User.UserRole.Name}` | All pages | User's role name | `{!$User.UserRole.Name}` |
| `{!$Client.FormFactor}` | All pages | Device type | `{!$Client.FormFactor}` |
| `{!$Permission.CustomPermission.name}` | App, Home, Record | Custom permission check | `{!$Permission.CustomPermission.View_Financials}` |
| `{!$Permission.StandardPermission.name}` | App, Home, Record | Standard permission check | `{!$Permission.StandardPermission.ModifyAllData}` |

**Span limit**: Relationship expressions can span no more than 5 fields. `{!Record.Account.Owner.Manager.Manager.Manager.LastName}` (6 spans) is NOT supported.

## Operators

| Operator | XML Value | Description |
|----------|-----------|-------------|
| Equals | `EQUAL` | Exact match |
| Not equal | `NE` | Does not match |
| Greater than | `GT` | Numeric/date comparison |
| Greater or equal | `GE` | Numeric/date comparison |
| Less than | `LT` | Numeric/date comparison |
| Less or equal | `LE` | Numeric/date comparison |
| Contains | `CONTAINS` | Substring match |

**Note**: The Metadata API docs list `EQUAL` and `NE` (not `NOT_EQUAL`). The UI may show different labels, but the XML must use these exact values.

## Boolean Filter Logic

When multiple `<criteria>` elements are present, use `<booleanFilter>` to define how they combine:

| Pattern | Meaning |
|---------|---------|
| `1 AND 2` | Both criteria must be true |
| `1 OR 2` | Either criterion can be true |
| `1 AND (2 OR 3)` | First must be true, plus either second or third |
| `NOT 1` | Criterion must be false |
| `1 AND 2 AND 3` | All three must be true |
| *(omitted)* | Default: all criteria combined with AND |

If only one `<criteria>` exists, `<booleanFilter>` is not needed.

## Common Recipes

### Show by Record Type

```xml
<visibilityRule>
    <criteria>
        <leftValue>{!Record.RecordType.DeveloperName}</leftValue>
        <operator>EQUAL</operator>
        <rightValue>Bug</rightValue>
    </criteria>
</visibilityRule>
```

### Show for Multiple Record Types

```xml
<visibilityRule>
    <booleanFilter>1 OR 2</booleanFilter>
    <criteria>
        <leftValue>{!Record.RecordType.DeveloperName}</leftValue>
        <operator>EQUAL</operator>
        <rightValue>Bug</rightValue>
    </criteria>
    <criteria>
        <leftValue>{!Record.RecordType.DeveloperName}</leftValue>
        <operator>EQUAL</operator>
        <rightValue>Enhancement</rightValue>
    </criteria>
</visibilityRule>
```

### Show by User Profile

```xml
<visibilityRule>
    <criteria>
        <leftValue>{!$User.Profile.Name}</leftValue>
        <operator>EQUAL</operator>
        <rightValue>System Administrator</rightValue>
    </criteria>
</visibilityRule>
```

### Show on Mobile Only

```xml
<visibilityRule>
    <criteria>
        <leftValue>{!$Client.FormFactor}</leftValue>
        <operator>EQUAL</operator>
        <rightValue>Small</rightValue>
    </criteria>
</visibilityRule>
```

### Show on Desktop Only

```xml
<visibilityRule>
    <criteria>
        <leftValue>{!$Client.FormFactor}</leftValue>
        <operator>EQUAL</operator>
        <rightValue>Large</rightValue>
    </criteria>
</visibilityRule>
```

### FormFactor Values

| Value | Device |
|-------|--------|
| `Small` | Phone (Salesforce mobile app) |
| `Medium` | Tablet |
| `Large` | Desktop (Lightning Experience) |

### Show by Custom Permission

```xml
<visibilityRule>
    <criteria>
        <leftValue>{!$Permission.CustomPermission.View_Financial_Data}</leftValue>
        <operator>EQUAL</operator>
        <rightValue>true</rightValue>
    </criteria>
</visibilityRule>
```

### Show When Field Is Not Empty

```xml
<visibilityRule>
    <criteria>
        <leftValue>{!Record.Description__c}</leftValue>
        <operator>NE</operator>
        <rightValue></rightValue>
    </criteria>
</visibilityRule>
```

### Show When Boolean Field Is True

```xml
<visibilityRule>
    <criteria>
        <leftValue>{!Record.Is_Active__c}</leftValue>
        <operator>EQUAL</operator>
        <rightValue>true</rightValue>
    </criteria>
</visibilityRule>
```

### Show When Numeric Field Exceeds Threshold

```xml
<visibilityRule>
    <criteria>
        <leftValue>{!Record.Amount}</leftValue>
        <operator>GE</operator>
        <rightValue>1000000</rightValue>
    </criteria>
</visibilityRule>
```

### Complex: Record Type + Field Condition

```xml
<visibilityRule>
    <booleanFilter>1 AND 2</booleanFilter>
    <criteria>
        <leftValue>{!Record.RecordType.DeveloperName}</leftValue>
        <operator>EQUAL</operator>
        <rightValue>Enterprise</rightValue>
    </criteria>
    <criteria>
        <leftValue>{!Record.AnnualRevenue}</leftValue>
        <operator>GE</operator>
        <rightValue>5000000</rightValue>
    </criteria>
</visibilityRule>
```

### Complex: Profile + Permission

```xml
<visibilityRule>
    <booleanFilter>1 OR 2</booleanFilter>
    <criteria>
        <leftValue>{!$User.Profile.Name}</leftValue>
        <operator>EQUAL</operator>
        <rightValue>System Administrator</rightValue>
    </criteria>
    <criteria>
        <leftValue>{!$Permission.CustomPermission.Finance_Access}</leftValue>
        <operator>EQUAL</operator>
        <rightValue>true</rightValue>
    </criteria>
</visibilityRule>
```

## Per-Action Visibility

Actions inside `force:highlightsPanel` can have individual visibility rules within `valueListItems`:

```xml
<componentInstanceProperties>
    <name>actionNames</name>
    <valueList>
        <valueListItems>
            <value>Edit</value>
        </valueListItems>
        <valueListItems>
            <value>Kick_Back_Bug</value>
            <visibilityRule>
                <criteria>
                    <leftValue>{!Record.RecordType.DeveloperName}</leftValue>
                    <operator>EQUAL</operator>
                    <rightValue>Bug</rightValue>
                </criteria>
            </visibilityRule>
        </valueListItems>
        <valueListItems>
            <value>Delete</value>
            <visibilityRule>
                <criteria>
                    <leftValue>{!$User.Profile.Name}</leftValue>
                    <operator>EQUAL</operator>
                    <rightValue>System Administrator</rightValue>
                </criteria>
            </visibilityRule>
        </valueListItems>
    </valueList>
</componentInstanceProperties>
```

## UX Best Practices for Visibility Rules

1. **Prefer Custom Permissions over Profiles** — Custom permissions are more maintainable and can be assigned via Permission Sets. Profile names can change.
2. **Use Record Type for layout variations** — Instead of creating multiple page assignments, use visibility rules to show/hide sections per record type on a single page.
3. **Consider mobile users** — Use `{!$Client.FormFactor}` to show simplified content on phones and richer content on desktop.
4. **Don't over-filter** — Every visibility rule adds client-side evaluation overhead. Use sparingly on frequently-loaded pages.
5. **Test empty states** — When all components in a region are hidden by visibility rules, the region renders as empty space. Consider what users see when no rules are met.
6. **Conditional warnings** — Use `flexipage:richText` with visibility rules for contextual alerts (e.g., "Credit hold active" when a boolean is true).
