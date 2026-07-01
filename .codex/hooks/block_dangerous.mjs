import { writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const scriptDir = dirname(fileURLToPath(import.meta.url))
const payload = await readJsonFromStdin()
const toolInput = payload.tool_input ?? payload.toolInput ?? {}
const command = typeof toolInput.command === 'string' ? toolInput.command : ''

writeFileSync(
  join(scriptDir, 'last_pretooluse.json'),
  `${JSON.stringify({
    timestamp: new Date().toISOString(),
    tool_name: payload.tool_name ?? payload.toolName ?? null,
    tool_input: toolInput,
    command,
  }, null, 2)}\n`,
)

const blocked = findBlockedPattern(command)

if (blocked) {
  console.log(JSON.stringify({
    hookSpecificOutput: {
      hookEventName: 'PreToolUse',
      permissionDecision: 'deny',
      permissionDecisionReason: `Blocked ${blocked}: ${command}`,
    },
  }))
}

function findBlockedPattern(rawCommand) {
  if (!rawCommand) return null

  if (/(^|[\r\n;&|()])\s*git(?:\.exe)?\s+push(?:\s|$)/i.test(rawCommand)) {
    return 'git push'
  }

  if (/(^|[\r\n;&|()])\s*git(?:\.exe)?\s+reset\b[^\r\n;&|]*\s--hard(?:\s|$)/i.test(rawCommand)) {
    return 'git reset --hard'
  }

  if (/(^|[\r\n;&|()])\s*rm\s+(?:-[A-Za-z]*r[A-Za-z]*f[A-Za-z]*|-[A-Za-z]*f[A-Za-z]*r[A-Za-z]*|-[^\s]*r[^\s]*\s+-[^\s]*f[^\s]*|-[^\s]*f[^\s]*\s+-[^\s]*r[^\s]*)(?:\s|$)/i.test(rawCommand)) {
    return 'rm -rf'
  }

  if (/(^|[\r\n;&|()])\s*Remove-Item\b(?=[^\r\n;&|]*\s-Recurse(?:\s|$))(?=[^\r\n;&|]*\s-Force(?:\s|$))/i.test(rawCommand)) {
    return 'Remove-Item -Recurse -Force'
  }

  return null
}

async function readJsonFromStdin() {
  const chunks = []

  for await (const chunk of process.stdin) {
    chunks.push(chunk)
  }

  const input = Buffer.concat(chunks).toString('utf8').trim()

  if (!input) return {}

  return JSON.parse(input)
}
