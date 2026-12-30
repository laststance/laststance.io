#!/usr/bin/env node
/**
 * Saves the Argos build of a Playwright run as argos-result.json, so the
 * changed screenshots can be read with `gh run download` without opening Argos.
 * The Argos GitHub App reports the commit statuses itself.
 *
 * The Playwright workflows run it after the tests:
 * `node scripts/argos-result.mjs playwright-output.txt`
 * It reads ARGOS_TOKEN.
 */
import { execFileSync } from 'node:child_process'
import { readFileSync, writeFileSync } from 'node:fs'
import { setTimeout as sleep } from 'node:timers/promises'

const STILL_COMPARING = new Set(['pending', 'progress'])

/**
 * Runs an Argos CLI command and parses its `--json` output.
 *
 * @param args - CLI arguments after `argos`, for example `['build', 'get', url]`.
 * @returns The parsed JSON the CLI printed.
 */
function argos(...args) {
  return JSON.parse(
    execFileSync('pnpm', ['exec', 'argos', ...args, '--json'], {
      encoding: 'utf8',
    }),
  )
}

async function main() {
  const [outputFile] = process.argv.slice(2)
  const buildUrl = readFileSync(outputFile, 'utf8')
    .match(/https:\/\/app\.argos-ci\.com\/\S+?\/builds\/\d+/g)
    ?.at(-1)
  if (!buildUrl) {
    console.log('No Argos build in the Playwright output; no result saved.')
    return
  }

  // Argos compares screenshots after the upload, so wait up to 5 minutes.
  let build = argos('build', 'get', buildUrl)
  for (let poll = 0; STILL_COMPARING.has(build.status) && poll < 30; poll++) {
    await sleep(10_000)
    build = argos('build', 'get', buildUrl)
  }
  const needsReview = STILL_COMPARING.has(build.status)
    ? null
    : argos('build', 'snapshots', buildUrl, '--needs-review')
  writeFileSync(
    'argos-result.json',
    JSON.stringify({ build, needsReview }, null, 2),
  )
  console.log(`Argos build ${build.status}: ${build.url}`)
}

await main()
