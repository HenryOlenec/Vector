/**
 * Pre-deploy hook: blocks broad Salesforce deployments.
 *
 * Reads PreToolUse JSON from stdin. If the command is a terminal execution
 * containing "sf project deploy" with a broad source path (force-app/ or
 * package.xml), it denies the action.
 */
"use strict";

let input = "";

process.stdin.setEncoding("utf8");
process.stdin.on("data", (chunk) => (input += chunk));
process.stdin.on("end", () => {
  try {
    const event = JSON.parse(input);
    const toolName = (event.toolName || "").toLowerCase();

    // Only inspect terminal/execute tool invocations
    if (!toolName.includes("terminal") && !toolName.includes("execute")) {
      allow();
      return;
    }

    const command =
      (event.toolInput && (event.toolInput.command || event.toolInput.input)) ||
      "";

    if (!command.includes("sf project deploy")) {
      allow();
      return;
    }

    // Check for broad deploy patterns
    const broadPatterns = [
      /--source-dir\s+force-app\/?(?:\s|$)/,
      /--source-dir\s+["']?force-app\/?["']?(?:\s|$)/,
      /-d\s+force-app\/?(?:\s|$)/,
      /-d\s+["']?force-app\/?["']?(?:\s|$)/,
      /--manifest\s/,
      /-x\s/,
    ];

    for (const pattern of broadPatterns) {
      if (pattern.test(command)) {
        deny(
          "Broad deployment blocked. Deploy only specific modified files with --source-dir pointing to individual file paths, not entire directories."
        );
        return;
      }
    }

    // Check for deploying a top-level directory without a specific file
    const sourceDirMatch = command.match(
      /--source-dir\s+["']?([^"'\s]+)["']?/g
    );
    if (sourceDirMatch) {
      for (const match of sourceDirMatch) {
        const path = match.replace(/--source-dir\s+["']?/, "").replace(/["']$/, "");
        // Allow paths to specific files or deep subdirectories
        // Block paths that end at a top-level metadata folder (e.g., force-app/main/default/classes/)
        const depth = path.split("/").filter(Boolean).length;
        if (depth <= 4 && !path.match(/\.\w+$/)) {
          deny(
            `Path "${path}" looks like a directory, not a specific file. Deploy individual files only.`
          );
          return;
        }
      }
    }

    allow();
  } catch {
    // Parse errors should not block the agent
    allow();
  }
});

function allow() {
  console.log(
    JSON.stringify({
      hookSpecificOutput: {
        hookEventName: "PreToolUse",
        permissionDecision: "allow",
      },
    })
  );
  process.exit(0);
}

function deny(reason) {
  console.log(
    JSON.stringify({
      hookSpecificOutput: {
        hookEventName: "PreToolUse",
        permissionDecision: "deny",
        permissionDecisionReason: reason,
      },
    })
  );
  process.exit(0);
}
