# AI Strategy — <Client>

> What AI does + doesn't do on this engagement. Architect-owned. Drafted during Constitution stage. Drives Claude's behavior across every session for this project.

---

## Default: AI is a consultant alongside the pod

Per the firm-wide stance (see [[SMBHD Documentation Principles]] + the deck): AI assists; human owns. PFEs direct AI; Architects shape strategy; Claude pushes back when prompts are vague or risky.

This file overlays the defaults with project-specific context.

---

## What AI does on this project

- <Specific work AI is expected to accelerate — e.g., "Apex generation for service-class logic", "Discovery transcript synthesis", "Generating page layouts + perm set rides">
- <Specific helpful behaviors — e.g., "ask devil's advocate questions before proposing solutions", "always cite the source document for AI-summarized content">

---

## What AI does NOT do on this project

- <Specific restrictions — e.g., "no Apex generation for the integration adapter (custom build per client requirement)", "no AI-drafted client emails without Architect review until further notice">
- <Compliance-driven restrictions — e.g., "no PHI fields visible to Claude regardless of which sandbox"; "no client-name-identifying data in AI inputs">

---

## Constraints (load-bearing)

| Constraint | Reason | Reference |
|---|---|---|
| <e.g., No production connection without DM + Architect approval> | <e.g., Standard SMBHD policy> | [[Org Connection Discipline Policy]] |
| <e.g., HIPAA — PHI fields are off-limits to Claude across all sandboxes> | <e.g., Client is healthcare-adjacent; HIPAA audit Q4> | [[decisions]] 2026-05-19 entry |
| <e.g., All client-facing deliverables get human edit pass before send> | <e.g., Default SMBHD standard; reinforced for this client because their CEO is highly critical of generic-consulting voice> | [[W2.I4 - Reading AI Output Critically]] |

---

## Automation tool preferences

Defaults from SMBHD apply unless overridden:

| Need | Default tool | Project override (if any) |
|---|---|---|
| Record-triggered automation | Flow (Before-Save when updating same record) | — |
| Complex business logic | Apex | — |
| Mass record updates without code | Flow or DataLoader | — |
| Async / heavy processing | Queueable / Batch Apex | — |
| External system integration | Named Credentials + Apex callout OR Platform Events | — |

Per [[coding-standards]] Flow section: avoid Workflow Rules + Process Builder for new work.

---

## Model selection (per [[Model Selection Guideline]])

Project-specific overrides to the default model defaults — usually none, but capture here if they exist:

| Task | Default model | Project override |
|---|---|---|
| Daily Claude Code work | Sonnet 4.6 | — |
| Apex / LWC generation | Opus 4.7 | — |
| Discovery synthesis / readbacks | Opus 4.6 | — |

---

## Architect-level escalations (specific to this project)

Per [[Architect Flagging Convention]] — plus these project-specific triggers:

- <e.g., Any change to the Order_Sync__c flow — that's the integration spine; Architect reviews>
- <e.g., Any work on the Payment_Processor object — high-stakes, compliance-tied>

---

## Open

- <Strategy items still being shaped>
- <Architect + client conversations needed to finalize>
