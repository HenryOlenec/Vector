# Skill: Production Readiness Report Generation

Generate a styled HTML report from production readiness audit findings.

## When to Use

After the sf-readiness orchestrator has collected findings from all subagents and needs to produce the HTML report file.

## HTML Report Template

Generate the HTML file using this template structure. Replace all `{placeholders}` with actual data.

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Production Readiness Report — {orgAlias}</title>
  <style>
    :root {
      --color-pass: #2e844a;
      --color-pass-bg: #e6f9ed;
      --color-warn: #dd7a01;
      --color-warn-bg: #fef3e0;
      --color-fail: #c23934;
      --color-fail-bg: #fde8e8;
      --color-skip: #706e6b;
      --color-skip-bg: #f3f3f3;
      --color-info: #0070d2;
      --color-info-bg: #e1f0ff;
      --color-border: #d8dde6;
      --color-bg: #f4f6f9;
      --color-text: #181818;
      --color-header-bg: #032d60;
      --font-family: 'Salesforce Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    }

    * { box-sizing: border-box; margin: 0; padding: 0; }

    body {
      font-family: var(--font-family);
      background: var(--color-bg);
      color: var(--color-text);
      line-height: 1.5;
      padding: 0;
    }

    .header {
      background: var(--color-header-bg);
      color: white;
      padding: 2rem 3rem;
    }

    .header h1 { font-size: 1.75rem; font-weight: 700; margin-bottom: 0.5rem; }
    .header .meta { font-size: 0.875rem; opacity: 0.85; }
    .header .meta span { margin-right: 2rem; }

    .container { max-width: 1200px; margin: 0 auto; padding: 2rem; }

    .summary-table {
      width: 100%;
      border-collapse: collapse;
      margin: 1.5rem 0;
      background: white;
      border-radius: 8px;
      overflow: hidden;
      box-shadow: 0 1px 3px rgba(0,0,0,0.1);
    }

    .summary-table th {
      background: var(--color-header-bg);
      color: white;
      padding: 0.75rem 1rem;
      text-align: left;
      font-size: 0.8125rem;
      text-transform: uppercase;
      letter-spacing: 0.05em;
    }

    .summary-table td {
      padding: 0.75rem 1rem;
      border-bottom: 1px solid var(--color-border);
      font-size: 0.875rem;
    }

    .summary-table tr:last-child td { border-bottom: none; }
    .summary-table tr:hover td { background: #f7f9fb; }
    .summary-table tfoot td { font-weight: 700; background: #f7f9fb; }

    .count-pass { color: var(--color-pass); font-weight: 600; }
    .count-warn { color: var(--color-warn); font-weight: 600; }
    .count-fail { color: var(--color-fail); font-weight: 600; }
    .count-skip { color: var(--color-skip); font-weight: 600; }

    .section {
      background: white;
      border-radius: 8px;
      margin: 1.5rem 0;
      box-shadow: 0 1px 3px rgba(0,0,0,0.1);
      overflow: hidden;
    }

    .section-header {
      padding: 1rem 1.5rem;
      cursor: pointer;
      display: flex;
      justify-content: space-between;
      align-items: center;
      background: #fafbfc;
      border-bottom: 1px solid var(--color-border);
      user-select: none;
    }

    .section-header:hover { background: #f0f2f5; }
    .section-header h2 { font-size: 1.125rem; font-weight: 600; }

    .section-header .badge-group { display: flex; gap: 0.5rem; }

    .badge {
      padding: 0.2rem 0.6rem;
      border-radius: 12px;
      font-size: 0.75rem;
      font-weight: 600;
    }

    .badge-pass { background: var(--color-pass-bg); color: var(--color-pass); }
    .badge-warn { background: var(--color-warn-bg); color: var(--color-warn); }
    .badge-fail { background: var(--color-fail-bg); color: var(--color-fail); }
    .badge-skip { background: var(--color-skip-bg); color: var(--color-skip); }
    .badge-info { background: var(--color-info-bg); color: var(--color-info); }

    .section-body { padding: 0; }

    .section-body.collapsed { display: none; }

    .category { padding: 1rem 1.5rem; border-bottom: 1px solid var(--color-border); }
    .category:last-child { border-bottom: none; }
    .category h3 { font-size: 0.9375rem; font-weight: 600; margin-bottom: 0.75rem; color: #444; }

    .finding {
      padding: 0.625rem 0.75rem;
      margin: 0.375rem 0;
      border-radius: 6px;
      font-size: 0.8125rem;
      display: flex;
      gap: 0.75rem;
      align-items: flex-start;
    }

    .finding-pass { background: var(--color-pass-bg); border-left: 3px solid var(--color-pass); }
    .finding-warn { background: var(--color-warn-bg); border-left: 3px solid var(--color-warn); }
    .finding-fail { background: var(--color-fail-bg); border-left: 3px solid var(--color-fail); }
    .finding-skip { background: var(--color-skip-bg); border-left: 3px solid var(--color-skip); }
    .finding-info { background: var(--color-info-bg); border-left: 3px solid var(--color-info); }

    .finding-icon { flex-shrink: 0; font-size: 1rem; line-height: 1.4; }
    .finding-content { flex: 1; }
    .finding-title { font-weight: 600; margin-bottom: 0.25rem; }
    .finding-details { color: #555; font-size: 0.8125rem; }
    .finding-recommendation { color: var(--color-fail); font-style: italic; margin-top: 0.25rem; font-size: 0.8125rem; }

    .stats-bar {
      display: flex;
      gap: 1.5rem;
      padding: 1rem 1.5rem;
      background: white;
      border-radius: 8px;
      box-shadow: 0 1px 3px rgba(0,0,0,0.1);
      margin-bottom: 1.5rem;
    }

    .stat {
      text-align: center;
      flex: 1;
    }

    .stat-number { font-size: 2rem; font-weight: 700; }
    .stat-label { font-size: 0.75rem; text-transform: uppercase; letter-spacing: 0.05em; color: #706e6b; }

    .footer {
      text-align: center;
      padding: 2rem;
      font-size: 0.75rem;
      color: #706e6b;
    }

    @media print {
      .section-body.collapsed { display: block !important; }
      .section-header { cursor: default; }
      body { background: white; }
      .header { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
    }
  </style>
</head>
<body>
  <div class="header">
    <h1>Production Readiness Report</h1>
    <div class="meta">
      <span><strong>Org:</strong> {orgAlias} ({orgId})</span>
      <span><strong>Instance:</strong> {instanceUrl}</span>
      <span><strong>Date:</strong> {reportDate}</span>
      <span><strong>Audited by:</strong> GitHub Copilot — sf-readiness agent</span>
    </div>
  </div>

  <div class="container">
    <!-- Stats Bar -->
    <div class="stats-bar">
      <div class="stat">
        <div class="stat-number count-pass">{totalPass}</div>
        <div class="stat-label">Passed</div>
      </div>
      <div class="stat">
        <div class="stat-number count-warn">{totalWarn}</div>
        <div class="stat-label">Warnings</div>
      </div>
      <div class="stat">
        <div class="stat-number count-fail">{totalFail}</div>
        <div class="stat-label">Failures</div>
      </div>
      <div class="stat">
        <div class="stat-number count-skip">{totalSkip}</div>
        <div class="stat-label">Skipped</div>
      </div>
      <div class="stat">
        <div class="stat-number" style="color: var(--color-info)">{totalInfo}</div>
        <div class="stat-label">Info</div>
      </div>
    </div>

    <!-- Summary Table -->
    <h2 style="margin-bottom: 0.5rem;">Summary by Section</h2>
    <table class="summary-table">
      <thead>
        <tr>
          <th>Section</th>
          <th>Pass</th>
          <th>Warn</th>
          <th>Fail</th>
          <th>Skip</th>
          <th>Info</th>
          <th>Total</th>
        </tr>
      </thead>
      <tbody>
        <!-- REPEAT for each section -->
        <tr>
          <td>{sectionName}</td>
          <td class="count-pass">{passCount}</td>
          <td class="count-warn">{warnCount}</td>
          <td class="count-fail">{failCount}</td>
          <td class="count-skip">{skipCount}</td>
          <td>{infoCount}</td>
          <td>{totalCount}</td>
        </tr>
        <!-- END REPEAT -->
      </tbody>
      <tfoot>
        <tr>
          <td>Total</td>
          <td class="count-pass">{totalPass}</td>
          <td class="count-warn">{totalWarn}</td>
          <td class="count-fail">{totalFail}</td>
          <td class="count-skip">{totalSkip}</td>
          <td>{totalInfo}</td>
          <td>{grandTotal}</td>
        </tr>
      </tfoot>
    </table>

    <!-- Section Details -->
    <!-- REPEAT for each section -->
    <div class="section">
      <div class="section-header" onclick="this.nextElementSibling.classList.toggle('collapsed')">
        <h2>{sectionName}</h2>
        <div class="badge-group">
          <!-- Only show badges for non-zero counts -->
          <span class="badge badge-fail">{failCount} fail</span>
          <span class="badge badge-warn">{warnCount} warn</span>
          <span class="badge badge-pass">{passCount} pass</span>
        </div>
      </div>
      <div class="section-body">
        <!-- REPEAT for each category in section -->
        <div class="category">
          <h3>{categoryName}</h3>

          <!-- REPEAT for each finding -->
          <div class="finding finding-{status}">
            <span class="finding-icon">{statusIcon}</span>
            <div class="finding-content">
              <div class="finding-title">{checkName}</div>
              <div class="finding-details">{details}</div>
              <!-- Only for WARN/FAIL -->
              <div class="finding-recommendation">Recommendation: {recommendation}</div>
            </div>
          </div>
          <!-- END finding REPEAT -->

        </div>
        <!-- END category REPEAT -->
      </div>
    </div>
    <!-- END section REPEAT -->

  </div>

  <div class="footer">
    Generated by sf-readiness agent &bull; {reportDate}
  </div>

  <script>
    // Status icons mapping
    const STATUS_ICONS = { PASS: '✅', WARN: '⚠️', FAIL: '❌', SKIP: '⏭️', INFO: 'ℹ️' };

    // Auto-expand sections with failures
    document.querySelectorAll('.section').forEach(section => {
      const failBadge = section.querySelector('.badge-fail');
      if (failBadge && parseInt(failBadge.textContent) > 0) {
        // Keep expanded (don't add collapsed)
      } else {
        section.querySelector('.section-body')?.classList.add('collapsed');
      }
    });
  </script>
</body>
</html>
```

## Status Icon Mapping

Use these icons in the HTML:

| Status | Icon | CSS Class |
|--------|------|-----------|
| PASS | ✅ | `finding-pass` |
| WARN | ⚠️ | `finding-warn` |
| FAIL | ❌ | `finding-fail` |
| SKIP | ⏭️ | `finding-skip` |
| INFO | ℹ️ | `finding-info` |

## File Output

Save the generated HTML to:
```
$env:TEMP\sf-readiness-report-{orgAlias}-{YYYY-MM-DD}.html
```

Use the `create_file` tool or write via terminal to create the file. After saving, report the full path to the user so they can open it in a browser.

## Rules

1. **Replace ALL placeholders** — no `{placeholder}` text should remain in the output
2. **Omit empty sections** — if a section was not audited, don't include it
3. **Hide zero badges** — only show badge counts > 0 in section headers
4. **Omit recommendation div** — for PASS, INFO, and SKIP findings, don't include the recommendation div
5. **Sections with failures stay expanded** — the JavaScript auto-collapses passing sections
6. **Print-friendly** — the `@media print` rule ensures collapsed sections expand when printing
