---
name: sf-permissions
description: "Generate and deploy Salesforce Permission Set and Permission Set Group metadata. Use when: creating permission sets, permission set groups, FLS metadata, record type visibility, object CRUD permissions, sharing rules, public groups, or fixing permission set deploy errors."
---
# SF Permissions Skill

Generate Permission Set, Permission Set Group, Public Group, and Sharing Rule metadata XML files and deploy them to a target org.

## When to Use

- Creating new Permission Sets or Permission Set Groups
- Generating FLS (Field-Level Security) metadata
- Setting up object CRUD permissions
- Configuring record type visibility
- Creating Public Groups and Sharing Rules (criteria-based or owner-based)
- Fixing permission set deployment errors (required fields, parent dependencies)

## Architecture

Use a **modular composition** pattern:

```
Feature Permission Sets (object/field access)
  ├── Object_Create_Edit      ← CRUD + FLS for a group of related objects
  ├── Object_Read              ← Read-only CRUD + FLS for same objects
  ├── ...
Record Type Permission Sets (RT visibility only)
  ├── RT_Sourcing              ← recordTypeVisibilities only
  ├── RT_Conference_Management
  └── ...
Permission Set Groups (compose the above)
  ├── Creator_Standard  = [Create_Edit PSs + RT PSs]
  ├── View_Only         = [Read PSs + all RT PSs]
  └── Admin             = [Create_Edit PSs + Admin PSs + all RT PSs]
```

This lets you mix-and-match access levels and record types independently.

## Procedure

### 1. Audit Required Fields (CRITICAL)

Before generating any permission set, discover all fields that **cannot** have `fieldPermissions` set. These are fields where `isNillable = false` — including MasterDetail lookups, required lookups, required checkboxes, and required text fields.

Run this anonymous Apex against the target org:

```apex
List<String> objects = new List<String>{
    'My_Object__c', 'My_Other_Object__c'
    // ... all objects you plan to include
};

for (String objName : objects) {
    Schema.SObjectType sot = Schema.getGlobalDescribe().get(objName);
    if (sot == null) continue;
    Map<String, Schema.SObjectField> fields = sot.getDescribe().fields.getMap();
    for (String fName : fields.keySet()) {
        Schema.DescribeFieldResult dfr = fields.get(fName).getDescribe();
        if (!dfr.isCustom()) continue;
        if (!dfr.isNillable()) {
            System.debug('REQUIRED|' + objName + '.' + dfr.getName());
        }
    }
}
```

Collect all output lines matching `REQUIRED|` — these fields must be excluded from `fieldPermissions` in every permission set.

**Why**: Salesforce rejects `fieldPermissions` entries on non-nillable fields with the error: *"You cannot deploy to a required field: Object.Field"*. This includes MasterDetail lookups, required checkboxes (default false still counts), required text/date fields, and any field with `required="true"` in its metadata.

### 2. Audit Parent Object Dependencies

When granting read access to a child object, the **same Permission Set** must also grant read to every parent object in the dependency chain. This is validated per-PS, not per-PSG.

Check for MasterDetail and required lookup relationships:

```apex
for (String objName : objects) {
    Schema.SObjectType sot = Schema.getGlobalDescribe().get(objName);
    if (sot == null) continue;
    for (Schema.SObjectField f : sot.getDescribe().fields.getMap().values()) {
        Schema.DescribeFieldResult dfr = f.getDescribe();
        if (dfr.getType() == Schema.DisplayType.REFERENCE && !dfr.isNillable()) {
            System.debug('PARENT_DEP|' + objName + ' requires ' +
                dfr.getReferenceTo()[0].getDescribe().getName());
        }
    }
}
```

Common dependency chains:
- `Invoice_Line_Item__c` → `Invoice__c` → `Sales_Order__c`
- `Archived_*__c` objects → `Archived_Booking__c`
- `Deposit_Schedule_Split__c` → `Deposit_Schedule__c` → parent object

**Each PS must independently include `objectPermissions` with `allowRead=true` for every parent in the chain.**

### 3. Generate XML Metadata

Permission Set XML must have elements in **strict alphabetical order by type**:

```xml
<?xml version="1.0" encoding="UTF-8"?>
<PermissionSet xmlns="http://soap.sforce.com/2006/schemas/metadata">
    <description>...</description>
    <fieldPermissions>          <!-- 1. All field permissions, sorted by field ref -->
        <editable>false</editable>
        <field>Object__c.Field__c</field>
        <readable>true</readable>
    </fieldPermissions>
    <hasActivationRequired>false</hasActivationRequired>
    <label>...</label>
    <objectPermissions>         <!-- 2. All object permissions, sorted by object name -->
        <allowCreate>false</allowCreate>
        <allowDelete>false</allowDelete>
        <allowEdit>false</allowEdit>
        <allowRead>true</allowRead>
        <modifyAllRecords>false</modifyAllRecords>
        <object>Object__c</object>
        <viewAllRecords>false</viewAllRecords>
    </objectPermissions>
    <recordTypeVisibilities>    <!-- 3. All RT visibilities, sorted by RT ref -->
        <recordType>Object__c.RT_Name</recordType>
        <visible>true</visible>
    </recordTypeVisibilities>
    <userPermissions>           <!-- 4. All user permissions, sorted by name -->
        <enabled>true</enabled>
        <name>RunReports</name>
    </userPermissions>
</PermissionSet>
```

**If elements are interleaved (e.g., objectPermissions mixed with fieldPermissions), the deploy will fail.** All elements of one type must be grouped together, and types must appear in alphabetical order.

For Permission Set Groups:

```xml
<?xml version="1.0" encoding="UTF-8"?>
<PermissionSetGroup xmlns="http://soap.sforce.com/2006/schemas/metadata">
    <description>...</description>
    <label>...</label>
    <status>Updated</status>
    <permissionSets>Permission_Set_API_Name</permissionSets>
    <permissionSets>Another_Permission_Set</permissionSets>
</PermissionSetGroup>
```

### 4. Use a Generator Script (Recommended)

For permission sets with many objects/fields, use a Python generator script rather than hand-crafting XML. See `scripts/generate_permission_sets.py` for a working example that:

- Defines field lists per object in a data structure
- Maintains a `REQUIRED_FLS_EXCLUDED` set of fields to skip
- Uses a `PSBuilder` class that collects elements and outputs them in correct metadata order
- Adds parent object dependencies in each builder function
- Generates both PS and PSG files

Key pattern from the generator:

```python
class PSBuilder:
    def add_field_perms(self, obj, fields, editable=False):
        for f in sorted(fields):
            field_ref = f"{obj}.{f}"
            if field_ref in REQUIRED_FLS_EXCLUDED:
                continue  # Skip required fields
            self.field_perms.append((field_ref, editable))

    def build(self, label, description):
        # Output elements in strict alphabetical order:
        # description → fieldPermissions → hasActivationRequired → label →
        # objectPermissions → recordTypeVisibilities → userPermissions
```

### 5. Deploy

Deploy using the sf-deploy skill. Permission sets do not require test classes:

```bash
sf project deploy start \
  --source-dir force-app/main/default/permissionsets \
  --source-dir force-app/main/default/permissionsetgroups \
  --target-org <alias>
```

### 6. Diagnose Deploy Errors

Common errors and fixes:

| Error | Cause | Fix |
|-------|-------|-----|
| *"You cannot deploy to a required field: X.Y"* | Field is non-nillable (`isNillable=false`) | Add `X.Y` to `REQUIRED_FLS_EXCLUDED` set and regenerate |
| *"Permission Read X depends on permission(s): Read Y"* | Child object X has a MasterDetail/required lookup to Y | Add `objectPermissions` with `allowRead=true` for Y in the same PS |
| *"no CustomField named X.Y found"* | Field exists in local metadata but not in the target org | Remove the field from the field list |
| *"Cannot create permission set group components since the following permission set names are invalid: X"* | A component PS failed to deploy | Fix the PS error first — PSG failures cascade from PS failures |

**Iterate**: After fixing errors and regenerating, redeploy. New required fields or dependencies may surface — each deploy attempt may reveal the next layer of issues.

## Guards

- **Always audit required fields before first deploy** — the `isNillable` describe check prevents most deploy failures
- **Never hand-edit generated XML** — fix the generator script and regenerate
- **Include parent object reads in every PS** that references child objects — PSG-level aggregation does not satisfy per-PS validation
- **Clean up temp Apex scripts** after running field audits
- **Deploy groups and sharing rules together** — sharing rules reference groups by name; if groups don't exist in the org yet, the deploy fails with "no Group named X found"

---

## Public Groups & Sharing Rules

When the org's OWD (Organization-Wide Default) is Private for an object, use Public Groups + Sharing Rules to control record visibility. PSGs control CRUD; sharing rules control which records users can see.

### Architecture Pattern

```
Public Groups (visibility membership)
  ├── Object_RT_GroupA        ← Users who should see RT "A" records
  ├── Object_RT_GroupB        ← Users who should see RT "B" records
  └── Object_All_Records      ← Users who should see ALL records

Sharing Rules (criteria-based or owner-based)
  ├── Criteria rule per RT    ← Matches RecordTypeId, shares to RT group
  └── Owner rule for "all"    ← Shares all internal users' records to the All group

Permission Set Groups (CRUD bottleneck)
  ├── View_Only PSG           ← Read-only CRUD — user sees records but can't edit
  ├── Creator PSG             ← Create/Edit CRUD — user can modify shared records
  └── Admin PSG               ← Full CRUD + elevated permissions
```

**Key insight**: Sharing rules can grant `Edit` access to everyone. The PSG acts as the CRUD bottleneck — a View Only user won't be able to edit even with Edit sharing, because their PS only grants `allowRead`. This eliminates the need for separate Read-only and Read/Write groups per RT.

### Public Group Metadata

File location: `force-app/main/default/groups/<GroupName>.group-meta.xml`

```xml
<?xml version="1.0" encoding="UTF-8"?>
<Group xmlns="http://soap.sforce.com/2006/schemas/metadata">
    <doesIncludeBosses>false</doesIncludeBosses>
    <name>Booking_RT_Sourcing</name>
</Group>
```

- `<name>` must match the file name (without `.group-meta.xml`)
- `<doesIncludeBosses>` — set to `false` unless you want the role hierarchy to automatically add managers

### Sharing Rules Metadata

File location: `force-app/main/default/sharingRules/<ObjectName>.sharingRules-meta.xml`

All sharing rules for one object go in a **single file**. Do not create separate files per rule.

#### Criteria-Based Rule (e.g., share by Record Type)

```xml
<sharingCriteriaRules>
    <fullName>Booking_RT_Sourcing_Share</fullName>
    <accessLevel>Edit</accessLevel>
    <label>Share Sourcing Bookings</label>
    <sharedTo>
        <group>Booking_RT_Sourcing</group>
    </sharedTo>
    <criteriaItems>
        <field>RecordTypeId</field>
        <operation>equals</operation>
        <value>Sourcing - Commissions</value>
    </criteriaItems>
</sharingCriteriaRules>
```

#### Owner-Based Rule (e.g., share all records)

```xml
<sharingOwnerRules>
    <fullName>Booking_All_Bookings_Share</fullName>
    <accessLevel>Edit</accessLevel>
    <label>Share All Bookings</label>
    <sharedFrom>
        <allInternalUsers></allInternalUsers>
    </sharedFrom>
    <sharedTo>
        <group>Booking_All_Bookings</group>
    </sharedTo>
</sharingOwnerRules>
```

### Sharing Rule `accessLevel` Values (CRITICAL)

The `accessLevel` field uses the **`ShareAccessLevelReadEdit` enum**. Valid values are:

| Value | Meaning |
|-------|---------|
| `Read` | Read Only |
| `Edit` | Read/Write |

**Common mistakes**:
- `ReadWrite` — **INVALID**, deploy fails
- `EditDelete` — **INVALID**, deploy fails
- `ReadOnly` — **INVALID**, deploy fails

The error message will say: `'X' is not a valid value for the enum 'ShareAccessLevelReadEdit'`

### Criteria-Based Rule: RecordTypeId Matching

When using `RecordTypeId` as the criteria field, use the **Record Type label** (not the Developer Name) as the `<value>`:

```xml
<!-- ✅ CORRECT — uses the RT label from the org -->
<value>Sourcing - Commissions</value>

<!-- ❌ WRONG — uses the Developer Name -->
<value>Sourcing</value>
```

Query the org to get the correct labels:
```bash
sf data query --target-org <alias> --query "SELECT DeveloperName, Name FROM RecordType WHERE SObjectType = 'Opportunity' AND IsActive = true" --json
```

### Deployment Order

**Groups and sharing rules must be deployed together** if the groups don't already exist in the target org. Sharing rules reference groups by API name — if the group isn't in the org, the deploy fails with: `"In field: group - no Group named X found"`

```bash
sf project deploy start \
  --source-dir force-app/main/default/groups \
  --source-dir force-app/main/default/sharingRules/Object.sharingRules-meta.xml \
  --target-org <alias>
```

If groups already exist in the org (from a prior deploy), you can deploy just the sharing rules file.
