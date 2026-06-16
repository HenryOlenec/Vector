# Salesforce DX Project Template

Central template for SMBHD Salesforce projects. Includes shared Copilot instructions, coding standards, skills, and tooling.

## Setup for a New Project

1. Clone or copy this template into your new project repo
2. Edit `.github/copilot-instructions.md` — update the **Project Configuration** table with your project name and org alias
3. Run `npm install` to set up linting and pre-commit hooks

## Syncing Copilot Instructions to Existing Projects

Run the sync script from this repo to push shared standards into a project:

```powershell
.\sync-copilot-instructions.ps1 -TargetRepo C:\path\to\your-project
```

**What syncs (shared):**
- `.github/instructions/` — Apex, LWC, trigger, deployment standards + shared conventions
- `.github/skills/` — sf-deploy, sf-scaffold, sf-code-review, sf-data-ops
- `.github/hooks/` — Pre-deploy guard (blocks broad deploys)
- `.github/agents/` — work-item-creator

**What doesn't sync (project-local):**
- `.github/copilot-instructions.md` — project-specific config (org alias, structure)
- `memory-decisions.instructions.md` — project architecture decisions
- `memory-status.instructions.md` — session work status

## Contributing Back

When you discover a convention or gotcha in a project repo that benefits all projects:

1. Update `memory-conventions.instructions.md` in the project repo
2. **Also** commit the same change here so future syncs include it
3. For team-wide SOPs, create a `Knowledge__c` record in the org

## What's Included

```
.github/
├── copilot-instructions.md              ← Main routing file (project-specific)
├── instructions/
│   ├── apex.instructions.md             ← Apex standards (shared)
│   ├── lwc.instructions.md              ← LWC standards (shared)
│   ├── triggers.instructions.md         ← Trigger standards (shared)
│   ├── deployment.instructions.md       ← Deploy rules (shared)
│   ├── memory-conventions.instructions.md  ← Shared conventions & gotchas
│   ├── memory-decisions.instructions.md    ← Project-local decisions
│   └── memory-status.instructions.md       ← Project-local session status
├── skills/
│   ├── sf-deploy/SKILL.md               ← Targeted deployment workflow
│   ├── sf-scaffold/SKILL.md             ← Component scaffolding
│   ├── sf-code-review/SKILL.md          ← PR review checklist
│   └── sf-data-ops/SKILL.md             ← Data query/export/import
├── hooks/
│   ├── pre-deploy-check.json            ← Hook config
│   └── check-deploy.js                  ← Blocks broad sf deploys
└── agents/
    └── work-item-creator.agent.md       ← Work item creation agent
```

## Resources

- [Salesforce Extensions Documentation](https://developer.salesforce.com/tools/vscode/)
- [Salesforce CLI Setup Guide](https://developer.salesforce.com/docs/atlas.en-us.sfdx_setup.meta/sfdx_setup/sfdx_setup_intro.htm)
- [Salesforce DX Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.sfdx_dev.meta/sfdx_dev/sfdx_dev_intro.htm)
- [Salesforce CLI Command Reference](https://developer.salesforce.com/docs/atlas.en-us.sfdx_cli_reference.meta/sfdx_cli_reference/cli_reference.htm)
