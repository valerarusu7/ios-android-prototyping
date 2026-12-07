// Lint gate: Biome ships many rules at "warn"/"info" severity and has no CLI flag to fail on
// infos, so this treats every diagnostic as a failure. It passes only at zero diagnostics.
import { spawnSync } from 'node:child_process'
import process from 'node:process'

interface BiomeSummary {
  readonly errors: number
  readonly warnings: number
  readonly infos: number
}

const isSummary = (value: unknown): value is BiomeSummary =>
  typeof value === 'object' &&
  value !== null &&
  'errors' in value &&
  typeof value.errors === 'number' &&
  'warnings' in value &&
  typeof value.warnings === 'number' &&
  'infos' in value &&
  typeof value.infos === 'number'

function readSummary(): BiomeSummary {
  const run = spawnSync('biome', ['ci', '--reporter=json', '--colors=off'], { encoding: 'utf8' })
  if (run.error !== undefined) {
    throw new Error('Could not start Biome. Run this through `pnpm lint`.', { cause: run.error })
  }
  const report: unknown = JSON.parse(run.stdout)
  const summary =
    typeof report === 'object' && report !== null && 'summary' in report ? report.summary : null
  if (!isSummary(summary)) {
    throw new Error(`Unexpected Biome report:\n${run.stdout}${run.stderr}`)
  }
  return summary
}

const { errors, warnings, infos } = readSummary()
const total = errors + warnings + infos

if (total === 0) {
  process.stdout.write('Biome: 0 diagnostics\n')
} else {
  // Re-run with the human-readable reporter so the findings are easy to read.
  spawnSync('biome', ['ci', '--diagnostic-level=info', '--max-diagnostics=none'], {
    stdio: 'inherit',
  })
  process.stderr.write(
    `\nBiome: ${errors} errors, ${warnings} warnings, ${infos} infos. Every diagnostic must be fixed.\n`,
  )
  process.exitCode = 1
}
