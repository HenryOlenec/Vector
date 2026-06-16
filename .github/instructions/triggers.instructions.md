---
applyTo: "**/*.trigger"
description: "Trigger standards — one trigger per object, TriggerHandler framework, handler delegation."
---
# Trigger Standards

## One Trigger Per Object

Every sObject gets exactly **one** trigger. All logic lives in a handler class.

```apex
trigger AccountTrigger on Account (
    before insert, before update, before delete,
    after insert, after update, after delete, after undelete
) {
    new AccountTriggerHandler().run();
}
```

## Handler Class

Extend `TriggerHandler` from the SMBHD Utils package:

```apex
public class AccountTriggerHandler extends TriggerHandler {

    public override void afterInsert() {
        List<Account> newAccounts = (List<Account>) Trigger.new;
        // delegate to service/helper methods
    }

    public override void afterUpdate() {
        List<Account> newAccounts = (List<Account>) Trigger.new;
        Map<Id, Account> oldMap = (Map<Id, Account>) Trigger.oldMap;
        // delegate to service/helper methods
    }
}
```

## Trigger_Setting__mdt

Each handler has a corresponding `Trigger_Setting__mdt` custom metadata record:
- `Trigger_Handler__c` = handler class name (e.g., `AccountTriggerHandler`)
- `Active__c` = `true` to enable, `false` to disable without deploying code

## Recursion Control

Use `TriggerHandler` built-in methods:
- `TriggerHandler.bypass('AccountTriggerHandler')` — skip handler execution
- `TriggerHandler.clearBypass('AccountTriggerHandler')` — re-enable
- Check `TriggerHandler.isBypassed('AccountTriggerHandler')` when needed

## Do NOT

- Put SOQL or DML directly in the trigger body.
- Create multiple triggers on the same object.
- Put business logic directly in handler methods — delegate to service classes for complex logic.
- Use `System.debug()` in triggers — use ExceptionService for error tracking.
