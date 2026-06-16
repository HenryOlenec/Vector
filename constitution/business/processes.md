# Business Processes — <Client>

> The business processes SF supports. One section per process. Diagram each where you can (mermaid lives well in markdown).

## Process 1 — <e.g., "Lead to Cash">

**Owner (client-side):** <name / role>
**Trigger:** <what starts the process>
**End state:** <what "done" looks like for one run of this process>

**Steps:**

1. <Step 1 — who does it, what system, what data>
2. <Step 2>
3. <Step 3>

**Hand-offs / decision points:**

- <Where one person/team passes work to another; where a yes/no decision changes the path>

**Where SF fits:** <which steps happen in Salesforce; which happen elsewhere>

**Known pain points today:** <what's broken, slow, error-prone, manual>

```mermaid
flowchart LR
    A[Step 1] --> B{Decision}
    B -->|yes| C[Step 2]
    B -->|no| D[Step 3]
```

---

## Process 2 — <e.g., "Quote to Order">

<Same shape as above>

---

<Add processes as the engagement surfaces them. Start with the ones in scope for this project; add others as they come up in Discovery.>
