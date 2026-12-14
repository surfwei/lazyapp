#!/usr/bin/env node
import { spawn } from 'node:child_process'
import { createRequire } from 'node:module'
import { constants } from 'node:os'
import process from 'node:process'
import { fileURLToPath } from 'node:url'

/** CLI arguments forwarded verbatim to the bundled Bun runtime. */
const args = process.argv.slice(2)
if (args.length === 1 && args[0] === '--update') {
  process.stderr.write('lazyapp is managed by npm. Run: npm install -g lazyapp@latest\n')
  process.exitCode = 1
}
else {
  /** Resolve Bun relative to this package, not the caller's PATH or workspace. */
  const require = createRequire(import.meta.url)
  /** Share the real terminal so OpenTUI retains interactive stdin and stdout. */
  const child = spawn(require.resolve('bun/bin/bun.exe'), [fileURLToPath(new URL('../src/main.js', import.meta.url)), ...args], {
    stdio: 'inherit',
  })
  /** Keep the launcher alive until lazyapp has restored the terminal. */
  function forward(signal) {
    // Windows sends console Ctrl+C to both processes; kill() would force-terminate Bun.
    if (process.platform !== 'win32')
      child.kill(signal)
  }
  process.on('SIGINT', forward)
  process.on('SIGTERM', forward)
  child.once('error', (error) => {
    process.stderr.write(`lazyapp: could not start Bun: ${error.message}\n`)
  })
  child.once('close', (code, signal) => {
    process.off('SIGINT', forward)
    process.off('SIGTERM', forward)
    process.exitCode = code ?? (signal ? 128 + constants.signals[signal] : 1)
  })
}
