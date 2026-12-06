// One entry point for the website's npm/yarn scripts:  node scripts/run.js <dev|build|start|export|format> [...args]
//   1. builds the Axelon framework packages of this repository if they are not built yet (packages/*/dist)
//   2. writes the docs search index (public/search-index.<lang>.json)
//   3. runs the Axelon CLI with the given command
import { spawn, spawnSync } from 'node:child_process'
import { cpSync, existsSync, readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const site = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const repo = resolve(site, '..')
const PACKAGES = [
  'shared',
  'reactivity',
  'compiler',
  'router',
  'cache',
  'server',
  'runtime',
  'runtime-web',
  'ssr',
  'core',
  'pulse',
  'video',
  'cli',
]
const args = process.argv.slice(2)
const command = args[0] ?? 'dev'
const isWindows = process.platform === 'win32'

function fail(message) {
  console.error(`\n✖ ${message}\n`)
  process.exit(1)
}

// 1. framework packages (only inside the Axelon repository; a standalone site uses the published packages)
const inRepo = existsSync(join(repo, 'packages', 'cli', 'package.json'))
if (inRepo) {
  const missing = PACKAGES.filter(
    (p) =>
      existsSync(join(repo, 'packages', p)) &&
      !existsSync(join(repo, 'packages', p, 'dist', p === 'cli' ? 'bin.js' : 'index.js'))
  )
  if (missing.length > 0 || process.env['AXELON_REBUILD'] === '1') {
    if (!existsSync(join(repo, 'node_modules', 'typescript'))) {
      fail(
        `The Axelon packages are not built yet and the repository's dependencies are missing.\n  Run once in ${repo}:\n    yarn install   (or: npm install)\n  then run this command again.`
      )
    }
    console.log(
      `◆ Building the Axelon framework packages (${missing.length > 0 ? `missing: ${missing.join(', ')}` : 'AXELON_REBUILD=1'})…`
    )
    const r = spawnSync(isWindows ? 'npm.cmd' : 'npm', ['run', 'build'], {
      cwd: repo,
      stdio: 'inherit',
      shell: isWindows,
    })
    if (r.status !== 0) fail('Building the framework packages failed (see the output above).')
  }
}

// 2. search index (plain Node: the docs loader has no framework imports)
if (command === 'dev' || command === 'build' || command === 'export') {
  const r = spawnSync(process.execPath, [join(site, 'scripts', 'content.js')], {
    cwd: site,
    stdio: 'inherit',
  })
  if (r.status !== 0) fail('Writing the search index failed.')
}

// 3. the CLI: the installed @axelon/cli, or the one in this repository
let bin = null
try {
  const require = createRequire(join(site, 'package.json'))
  const pkgPath = require.resolve('@axelon/cli/package.json')
  const pkg = JSON.parse(readFileSync(pkgPath, 'utf8'))
  const rel = typeof pkg.bin === 'string' ? pkg.bin : pkg.bin?.axelon
  if (rel) bin = join(dirname(pkgPath), rel)
} catch {
  /* not installed: fall back to the repository */
}
if ((bin === null || !existsSync(bin)) && inRepo)
  bin = join(repo, 'packages', 'cli', 'dist', 'bin.js')
if (bin === null || !existsSync(bin))
  fail('The Axelon CLI was not found. Install the dependencies (yarn install) and try again.')

const child = spawn(process.execPath, [bin, ...args], { cwd: site, stdio: 'inherit' })
for (const sig of ['SIGINT', 'SIGTERM']) process.on(sig, () => child.kill(sig))
child.on('exit', (code, signal) => {
  if (signal || code !== 0) process.exit(signal ? 1 : (code ?? 1))
  if (command === 'build' && process.env['VERCEL'] === '1') {
    const functionDir = join(site, '.vercel', 'output', 'functions', 'index.func')
    const contentDir = join(site, 'src', 'content')
    if (existsSync(functionDir) && existsSync(contentDir)) {
      cpSync(contentDir, join(functionDir, 'src', 'content'), { recursive: true })
    }
  }
  process.exit(0)
})
