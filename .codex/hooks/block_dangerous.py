import json
import re
import sys
from datetime import datetime, timezone
from pathlib import Path


payload = json.load(sys.stdin) if not sys.stdin.isatty() else {}
tool_input = payload.get("tool_input") or payload.get("toolInput") or {}
command = tool_input.get("command") if isinstance(tool_input.get("command"), str) else ""

log_path = Path(__file__).with_name("last_pretooluse.json")
log_path.write_text(
    json.dumps(
        {
            "timestamp": datetime.now(timezone.utc).isoformat(),
            "tool_name": payload.get("tool_name") or payload.get("toolName"),
            "tool_input": tool_input,
            "command": command,
        },
        indent=2,
    )
    + "\n",
    encoding="utf-8",
)


def find_blocked_pattern(raw_command: str) -> str | None:
    if not raw_command:
        return None

    checks = [
        (
            r"(^|[\r\n;&|()])\s*git(?:\.exe)?\s+push(?:\s|$)",
            "git push",
        ),
        (
            r"(^|[\r\n;&|()])\s*git(?:\.exe)?\s+reset\b[^\r\n;&|]*\s--hard(?:\s|$)",
            "git reset --hard",
        ),
        (
            r"(^|[\r\n;&|()])\s*rm\s+(?:-[A-Za-z]*r[A-Za-z]*f[A-Za-z]*|-[A-Za-z]*f[A-Za-z]*r[A-Za-z]*|-[^\s]*r[^\s]*\s+-[^\s]*f[^\s]*|-[^\s]*f[^\s]*\s+-[^\s]*r[^\s]*)(?:\s|$)",
            "rm -rf",
        ),
        (
            r"(^|[\r\n;&|()])\s*Remove-Item\b(?=[^\r\n;&|]*\s-Recurse(?:\s|$))(?=[^\r\n;&|]*\s-Force(?:\s|$))",
            "Remove-Item -Recurse -Force",
        ),
    ]

    for pattern, label in checks:
        if re.search(pattern, raw_command, re.IGNORECASE):
            return label

    return None


blocked = find_blocked_pattern(command)

if blocked:
    print(
        json.dumps(
            {
                "hookSpecificOutput": {
                    "hookEventName": "PreToolUse",
                    "permissionDecision": "deny",
                    "permissionDecisionReason": f"Blocked {blocked}: {command}",
                }
            }
        )
    )
