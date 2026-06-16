---
applyTo: ["**/*.js", "**/*.html"]
description: "Lightning Web Component standards — wire service, error handling, accessibility, naming, SMBHD Utils components."
---
# LWC Standards

## Component Naming

- Folder and file names: `camelCase` — `invoiceLineEditor`, `accountSearch`
- HTML attributes: `kebab-case` — `data-record-id`, `onvalue-change`
- JavaScript properties: `camelCase` — `recordId`, `isLoading`
- Constants: `UPPER_SNAKE_CASE` — `MAX_RESULTS`

## Data Access

- **Prefer wire service** (`@wire`) over imperative calls for reactive data.
- Use imperative Apex calls only when you need to control timing (e.g., after user action).
- Always handle wire errors:
  ```javascript
  @wire(getRecords, { accountId: '$recordId' })
  wiredRecords({ data, error }) {
      if (data) {
          this.records = data;
      } else if (error) {
          this.error = reduceErrors(error);
      }
  }
  ```

## Error Handling

- Use `reduceErrors()` from `c/utils` (SMBHD Utils) to normalize error shapes.
- Display errors using `c-messages` component for user-facing messages.
- Never silently swallow errors in `.catch()` blocks.

## SMBHD Utils Components

Available from the SMBHD Utils package:
- `c/utils` — `deepClone()`, `classSet()`, `reduceErrors()`, `timeout()`, `normalizeBoolean()`, `isRecordId()`
- `c-messages` — Formatted error/success/warning messages
- `c-lookup` — Record lookup component (uses LookupService)
- `c-datatable` — Enhanced datatable with inline editing

## Accessibility

- Use semantic HTML (`<h1>`–`<h6>`, `<section>`, `<nav>`, `<button>`).
- All `<img>` tags must have `alt` attributes.
- All interactive elements must be keyboard-navigable.
- Use `aria-label`, `aria-describedby` where appropriate.
- Do not use `<div>` or `<span>` for clickable elements — use `<button>` or `<a>`.

## Styling

- Use SLDS (Salesforce Lightning Design System) classes where possible.
- Component-scoped CSS only — no global style overrides.
- Follow the 4-space indent, 120-character line maximum convention.

## Performance

- Minimize reactive property changes to avoid unnecessary re-renders.
- Use `disconnectedCallback()` to clean up event listeners or timers.
- Debounce search inputs — use `timeout()` from `c/utils`.

## Testing

- Jest tests live alongside the component in a `__tests__/` folder.
- Mock wire adapters and Apex methods.
- Test user interactions, conditional rendering, and error states.
