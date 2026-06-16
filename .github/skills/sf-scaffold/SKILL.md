---
name: sf-scaffold
description: "Scaffold new Salesforce components — Apex classes, triggers, LWC, test classes. Use when: creating new components, setting up boilerplate, starting a new feature."
---
# SF Scaffold Skill

Generate properly structured Salesforce components following SMBHD standards.

## MCP Preference (LWC Scaffolding)

When scaffolding LWC components, check if the Salesforce DX MCP server is available:

```
tool_search_tool_regex pattern="mcp_salesforce_dx_create_lwc|mcp_salesforce_dx_create_lwc_jest"
```

- **If LWC MCP tools are found**: Use `create_lwc_component_from_prd` for component generation and `create_lwc_jest_tests` for test scaffolding. These produce higher-quality output than static templates. The MCP LWC expert toolset includes 20+ additional tools — see [Salesforce MCP docs](https://www.npmjs.com/package/@salesforce/mcp) for the full list.
- **If NOT found**: Tell the user: *"Tip: The Salesforce DX MCP server is configured in `.vscode/mcp.json` but isn't running. Start it for AI-assisted LWC scaffolding."* Then fall back to the templates below.

MCP covers **LWC scaffolding only**. Apex classes, test classes, and triggers always use the templates below.

## Available Scaffolds

### Apex Class

Creates: `ClassName.cls` + `ClassName.cls-meta.xml`

```apex
public with sharing class {ClassName} {

}
```

Meta XML:
```xml
<?xml version="1.0" encoding="UTF-8"?>
<ApexClass xmlns="http://soap.sforce.com/2006/schemas/metadata">
    <apiVersion>64.0</apiVersion>
    <status>Active</status>
</ApexClass>
```

### Apex Test Class

Creates: `ClassNameTest.cls` + `ClassNameTest.cls-meta.xml`

```apex
@IsTest
private class {ClassName}Test {

    @TestSetup
    static void makeData() {
        // Use TestDataFactory or create test records
    }

    @IsTest
    static void testBulkInsert() {
        // Bulk test with 200 records
        List<SObject> records = new List<SObject>();
        for (Integer i = 0; i < 200; i++) {
            // records.add(...)
        }

        Test.startTest();
        // invoke method under test
        Test.stopTest();

        // Assert results
        Assert.areEqual(200, [SELECT COUNT() FROM SObject]);
    }

    @IsTest
    static void testNegativeCase() {
        // Test invalid input, missing permissions, or boundary conditions
        try {
            // invoke method with bad input
            Assert.fail('Expected exception was not thrown');
        } catch (Exception ex) {
            Assert.isTrue(ex.getMessage().contains('expected message'));
        }
    }
}
```

### Trigger + Handler

Creates 4 files:
- `{Object}Trigger.trigger` + `.trigger-meta.xml`
- `{Object}TriggerHandler.cls` + `.cls-meta.xml`

Trigger:
```apex
trigger {Object}Trigger on {Object} (
    before insert, before update, before delete,
    after insert, after update, after delete, after undelete
) {
    new {Object}TriggerHandler().run();
}
```

Handler:
```apex
public class {Object}TriggerHandler extends TriggerHandler {

    public override void afterInsert() {
        List<{Object}> newRecords = (List<{Object}>) Trigger.new;
    }

    public override void afterUpdate() {
        List<{Object}> newRecords = (List<{Object}>) Trigger.new;
        Map<Id, {Object}> oldMap = (Map<Id, {Object}>) Trigger.oldMap;
    }
}
```

**Reminder:** Create a `Trigger_Setting__mdt` record with `Trigger_Handler__c = '{Object}TriggerHandler'` and `Active__c = true`.

### LWC Component

Creates folder with: `componentName.html`, `componentName.js`, `componentName.js-meta.xml`

```javascript
import { LightningElement, api, wire } from 'lwc';

export default class {ComponentName} extends LightningElement {
    @api recordId;
}
```

Meta XML:
```xml
<?xml version="1.0" encoding="UTF-8"?>
<LightningComponentBundle xmlns="http://soap.sforce.com/2006/schemas/metadata">
    <apiVersion>64.0</apiVersion>
    <isExposed>true</isExposed>
    <targets>
        <target>lightning__RecordPage</target>
    </targets>
</LightningComponentBundle>
```

## Procedure

1. Ask what type of component to scaffold (if not clear from request)
2. Determine the name and object (if applicable)
3. Create all files in the correct directory under `force-app/main/default/`
4. Populate with the appropriate template above
5. Remind the user of any setup steps (e.g., Trigger_Setting__mdt for triggers)

## Rules

- API version: `64.0`
- Always create meta XML alongside the component
- Always include a test class skeleton when scaffolding Apex classes
- Use `with sharing` by default for Apex classes
- Follow naming conventions from `apex.instructions.md` and `lwc.instructions.md`
