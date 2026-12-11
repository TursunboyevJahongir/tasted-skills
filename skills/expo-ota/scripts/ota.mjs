#!/usr/bin/env node
// expo-ota: decide OTA vs store build, record store builds, publish and roll back
// EAS Updates for an Expo / React Native app (bare or CNG). Copy this file into the
// app as scripts/ota.mjs and add the npm scripts below; run them from the app folder.
//
//   npm run ota:check [-- ios|android]                  OTA or FULL BUILD, per platform
//   npm run ota:record -- ios|android [--artifact <.xcarchive|.ipa|.app|.aab|.apk>]
//                                                       right after a store build
//   npm run ota:publish -- --message "..." [--platform ios|android] [--rollout 10]
//   npm run ota:status                                  channel and recent updates
//   npm run ota:rollback -- --group <id> | --embedded [--platform ios|android]
//
// Needs expo-updates with runtimeVersion { "policy": "fingerprint" }: the fingerprint is
// the runtime version expo-updates embeds into a build. Equal fingerprint = same native
// code, so a JS/asset update can run on that build. Any native change (new native module,
// Podfile, AndroidManifest, native app config, versions in ios/ or android/, Expo/RN
// upgrade) changes it and needs a store build.
//
// Optional env: OTA_CHANNEL (default: app config expo-channel-name, else "production"),
// OTA_ENV_IGNORE (comma-separated EXPO_PUBLIC_* keys left out of the env comparison).
import { createHash } from 'node:crypto';
import { execFileSync, spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { basename, dirname, join } from 'node:path';
import { parseArgs } from 'node:util';

const fail = (message) => {
  console.error(`ota: ${message}`);
  process.exit(1);
};

// The app folder: the nearest package.json upwards from here that depends on expo-updates.
function findRoot(start) {
  for (let dir = start; ; dir = dirname(dir)) {
    const file = join(dir, 'package.json');
    if (existsSync(file)) {
      const pkg = JSON.parse(readFileSync(file, 'utf8'));
      if (pkg.dependencies?.['expo-updates'] || pkg.devDependencies?.['expo-updates']) return dir;
    }
    if (dirname(dir) === dir) return fail('no package.json with expo-updates found from here upwards; run inside the app folder.');
  }
}

const root = findRoot(process.cwd());
const baselineFile = join(root, 'ota', 'store-builds.json');
const PLATFORMS = ['ios', 'android'];
// Pinned so flags do not change under us in the middle of an incident.
const EAS_CLI = 'eas-cli@28.2.0';
const requireFromUpdates = createRequire(join(root, 'node_modules', 'expo-updates', 'package.json'));
const { diffFingerprints } = requireFromUpdates('@expo/fingerprint');
const requireFromExpo = createRequire(join(root, 'node_modules', 'expo', 'package.json'));
const expoEnv = requireFromExpo('@expo/env');
const appConfig = (() => {
  try {
    return requireFromExpo('expo/config').getConfig(root, { skipSDKVersionRequirement: true, isPublicConfig: true }).exp;
  } catch {
    return {};
  }
})();
const CHANNEL = process.env.OTA_CHANNEL || appConfig.updates?.requestHeaders?.['expo-channel-name'] || 'production';

const git = (...args) => execFileSync('git', args, { cwd: root, encoding: 'utf8' }).trim();

function fingerprint(platform) {
  const out = execFileSync(
    process.execPath,
    [join(root, 'node_modules', 'expo-updates', 'bin', 'cli.js'), 'fingerprint:generate', '--platform', platform],
    { cwd: root, encoding: 'utf8', maxBuffer: 64 * 1024 * 1024, stdio: ['ignore', 'pipe', 'pipe'] },
  );
  return JSON.parse(out);
}

function readBaselines() {
  return existsSync(baselineFile) ? JSON.parse(readFileSync(baselineFile, 'utf8')) : {};
}

// EXPO_PUBLIC_* values are inlined into the JS bundle. An OTA is bundled on this
// machine, so it must use the same values the store build used. Only hashes are kept.
// Keys that legitimately differ per store build (e.g. a build number set only for store
// builds) go in OTA_ENV_IGNORE.
const ENV_NOT_COMPARED = new Set((process.env.OTA_ENV_IGNORE || '').split(',').map((k) => k.trim()).filter(Boolean));
function publicEnv() {
  const previous = process.env.NODE_ENV;
  process.env.NODE_ENV = 'production';
  const { env: fromFiles } = expoEnv.parseProjectEnv(root, { silent: true });
  if (previous === undefined) delete process.env.NODE_ENV;
  else process.env.NODE_ENV = previous;
  const merged = { ...fromFiles };
  for (const [key, value] of Object.entries(process.env)) if (key.startsWith('EXPO_PUBLIC_')) merged[key] = value;
  return Object.fromEntries(
    Object.entries(merged).filter(([key]) => key.startsWith('EXPO_PUBLIC_') && !ENV_NOT_COMPARED.has(key)).sort(),
  );
}

const hashValue = (value) => createHash('sha256').update(String(value)).digest('hex').slice(0, 16);
const hashEnv = (env) => Object.fromEntries(Object.entries(env).map(([key, value]) => [key, hashValue(value)]));

function localUrlProblems(env) {
  const local = /^(localhost|127\.|10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.|0\.0\.0\.0|\[?::1\]?)/i;
  const problems = [];
  for (const [key, value] of Object.entries(env)) {
    for (const url of String(value).split(',').map((v) => v.trim()).filter(Boolean)) {
      if (!/^https?:\/\//i.test(url)) continue;
      const host = url.replace(/^https?:\/\//i, '').split(/[/:?#]/)[0];
      if (/^http:\/\//i.test(url)) problems.push(`${key} uses http://`);
      if (local.test(host) || /(^|\.)(staging|dev|test)\./i.test(host)) problems.push(`${key} points at ${host}`);
    }
  }
  return problems;
}

function envProblems(base) {
  const current = publicEnv();
  const problems = localUrlProblems(current);
  if (!base?.env) return problems;
  const now = hashEnv(current);
  for (const key of new Set([...Object.keys(base.env), ...Object.keys(now)])) {
    if (!(key in now)) problems.push(`${key} is missing (the store build had it)`);
    else if (!(key in base.env)) problems.push(`${key} is new (the store build did not have it)`);
    else if (now[key] !== base.env[key]) problems.push(`${key} differs from the store build`);
  }
  return problems;
}

// Version and build of the store build being recorded: native files when they exist
// (bare), else the app config (CNG).
function nativeVersion(platform) {
  const fromConfig =
    platform === 'ios'
      ? { version: appConfig.version, build: appConfig.ios?.buildNumber }
      : { version: appConfig.version, build: appConfig.android?.versionCode?.toString() };
  try {
    if (platform === 'ios') {
      const project = readdirSync(join(root, 'ios')).find((name) => name.endsWith('.xcodeproj'));
      const plistFile = project && join(root, 'ios', basename(project, '.xcodeproj'), 'Info.plist');
      if (!plistFile || !existsSync(plistFile)) return fromConfig;
      const plist = readFileSync(plistFile, 'utf8');
      const pbx = readFileSync(join(root, 'ios', project, 'project.pbxproj'), 'utf8');
      const pick = (key) => plist.match(new RegExp(`<key>${key}</key>\\s*<string>([^<]+)</string>`))?.[1];
      // $(MARKETING_VERSION) etc.: take the value from the project; first match may be an
      // extension target, so prefer the app config when it is set.
      const resolve = (value, setting, fallback) =>
        value?.includes('$(') ? fallback ?? pbx.match(new RegExp(`${setting} = "?([^";]+)"?;`))?.[1] : value;
      return {
        version: resolve(pick('CFBundleShortVersionString'), 'MARKETING_VERSION', fromConfig.version),
        build: resolve(pick('CFBundleVersion'), 'CURRENT_PROJECT_VERSION', fromConfig.build),
      };
    }
    const gradleFile = join(root, 'android', 'app', 'build.gradle');
    if (!existsSync(gradleFile)) return fromConfig;
    const gradle = readFileSync(gradleFile, 'utf8');
    return {
      version: gradle.match(/^\s*versionName\s+"([^"]+)"/m)?.[1] ?? fromConfig.version,
      build: gradle.match(/^\s*versionCode\s+(\d+)/m)?.[1] ?? fromConfig.build,
    };
  } catch {
    return fromConfig;
  }
}

function describeSource(source) {
  if (!source) return '(unknown)';
  return source.type === 'contents' ? `config: ${source.id}` : `${source.type}: ${source.filePath}`;
}

function parsePlatforms(value) {
  if (!value || value === 'all') return PLATFORMS;
  if (!PLATFORMS.includes(value)) fail(`unknown platform "${value}" (use ios, android or all)`);
  return [value];
}

function dirtyFiles() {
  return execFileSync('git', ['status', '--porcelain', '--untracked-files=normal'], { cwd: root, encoding: 'utf8' })
    .split('\n')
    .filter(Boolean);
}

function check(platforms) {
  const baselines = readBaselines();
  const results = [];
  for (const platform of platforms) {
    const current = fingerprint(platform);
    const base = baselines[platform];
    if (!base) {
      results.push({ platform, ota: false, runtime: current.hash, reason: 'no store build with expo-updates is recorded yet' });
      continue;
    }
    if (base.runtime === current.hash) {
      results.push({ platform, ota: true, runtime: current.hash, base });
      continue;
    }
    const changes = diffFingerprints({ sources: base.sources, hash: base.runtime }, current);
    results.push({ platform, ota: false, runtime: current.hash, base, changes });
  }

  for (const r of results) {
    const label = r.base ? `store build ${r.base.version} (${r.base.build}), commit ${r.base.commit.slice(0, 8)}` : 'none';
    console.log(`\n${r.platform}: ${r.ota ? 'OTA ok' : 'FULL BUILD needed'}`);
    console.log(`  baseline: ${label}`);
    console.log(`  runtime now: ${r.runtime}${r.base ? `  (store build: ${r.base.runtime})` : ''}`);
    if (r.reason) console.log(`  why: ${r.reason}`);
    if (r.changes) {
      console.log('  native changes since the store build:');
      for (const c of r.changes.slice(0, 25)) {
        const src = c.afterSource ?? c.beforeSource ?? c.source;
        console.log(`    ${c.op.padEnd(7)} ${describeSource(src)}`);
        if (src?.type === 'dir') {
          // The fingerprint hashes whole native dirs; git names the files inside,
          // committed and uncommitted (including new untracked files).
          try {
            const tracked = git('diff', '--name-status', r.base.commit, '--', src.filePath);
            const untracked = git('ls-files', '--others', '--exclude-standard', '--', src.filePath)
              .split('\n')
              .filter(Boolean)
              .map((f) => `??\t${f}`)
              .join('\n');
            const files = [tracked, untracked].filter(Boolean).join('\n');
            if (files) console.log(files.replace(/^/gm, '              '));
          } catch {}
        }
      }
      if (r.changes.length > 25) console.log(`    ... and ${r.changes.length - 25} more`);
    }
    if (r.ota && r.base) {
      try {
        const js = git('diff', '--stat', `${r.base.commit}..HEAD`, '--', '.', ':!ios', ':!android', ':!ota');
        console.log(js ? `  committed changes the update would carry:\n${js.replace(/^/gm, '    ')}` : '  no committed changes since the store build');
      } catch {
        console.log('  (baseline commit not in this checkout; run git fetch)');
      }
    }
  }

  const dirty = dirtyFiles();
  if (dirty.length) {
    console.log(`\nwarning: ${dirty.length} uncommitted/untracked file(s). An OTA bundles the working tree, so these would ship too:`);
    for (const line of dirty.slice(0, 15)) console.log(`  ${line}`);
  }

  const full = results.filter((r) => !r.ota).map((r) => r.platform);
  const verdict = full.length === 0 ? 'OTA' : full.length === results.length ? 'FULL BUILD' : `MIXED (full build: ${full.join(', ')})`;
  console.log(`\nVERDICT: ${verdict}`);
  return { results, dirty };
}

// The runtime version a built artifact carries: EXUpdates.bundle/fingerprint on iOS,
// assets/fingerprint on Android (base/assets/ inside an .aab).
function artifactFingerprint(path) {
  if (!existsSync(path)) fail(`artifact not found: ${path}`);
  const pattern = /(^|\/)(EXUpdates\.bundle\/fingerprint|assets\/fingerprint)$/;
  if (statSync(path).isDirectory()) {
    const stack = [path];
    while (stack.length) {
      const dir = stack.pop();
      for (const entry of readdirSync(dir, { withFileTypes: true })) {
        const full = join(dir, entry.name);
        if (entry.isDirectory()) stack.push(full);
        else if (pattern.test(full) && !full.includes('/PlugIns/')) return readFileSync(full, 'utf8').trim();
      }
    }
    return fail(`no embedded fingerprint inside ${path}`);
  }
  const entries = execFileSync('unzip', ['-Z1', path], { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 })
    .split('\n')
    .filter((name) => pattern.test(name) && !name.includes('/PlugIns/'));
  if (entries.length !== 1) fail(`expected one embedded fingerprint inside ${path}, found ${entries.length}`);
  return execFileSync('unzip', ['-p', path, entries[0]], { encoding: 'utf8' }).trim();
}

function record(argv) {
  const { values, positionals } = (() => {
    try {
      return parseArgs({ args: argv, options: { artifact: { type: 'string' } }, allowPositionals: true });
    } catch (error) {
      return fail(error.message);
    }
  })();
  const platform = positionals[0];
  if (!PLATFORMS.includes(platform) || positionals.length !== 1) fail('usage: npm run ota:record -- ios|android [--artifact <path>]');
  // The build embeds the fingerprint of the working tree it was built from, so record
  // from that same tree. Uncommitted files are noted, not fatal.
  const dirty = dirtyFiles().filter((line) => !/^.. ota\//.test(line));
  if (dirty.length) console.warn(`warning: ${dirty.length} uncommitted file(s); the recorded commit may not match the build.`);
  const fp = fingerprint(platform);
  if (values.artifact) {
    const embedded = artifactFingerprint(values.artifact);
    if (embedded !== fp.hash) {
      fail(`the artifact carries runtime ${embedded} but this tree gives ${fp.hash}: record from the exact tree the build was made from.`);
    }
    console.log(`${platform}: artifact runtime matches (${embedded}).`);
  } else {
    console.warn('warning: no --artifact given, so the embedded runtime was not compared with this tree.');
  }
  const env = publicEnv();
  const baselines = readBaselines();
  baselines[platform] = {
    ...nativeVersion(platform),
    commit: git('rev-parse', 'HEAD'),
    uncommittedFiles: dirty.length,
    recordedAt: new Date().toISOString(),
    runtime: fp.hash,
    env: hashEnv(env),
    sources: fp.sources,
  };
  mkdirSync(dirname(baselineFile), { recursive: true });
  writeFileSync(baselineFile, `${JSON.stringify(baselines, null, 2)}\n`);
  const b = baselines[platform];
  console.log(`${platform}: recorded store build ${b.version} (${b.build}) runtime ${b.runtime}, ${Object.keys(env).length} EXPO_PUBLIC_* values (hashed).`);
  const problems = localUrlProblems(env);
  if (problems.length) console.warn(`warning: ${problems.join('; ')}`);
  console.log('Commit ota/store-builds.json.');
}

function flags(argv, options) {
  try {
    return parseArgs({ args: argv, options }).values;
  } catch (error) {
    return fail(error.message);
  }
}

function eas(args) {
  console.log(`\nnpx ${EAS_CLI} ${args.join(' ')}`);
  const run = spawnSync('npx', ['--yes', EAS_CLI, ...args], { cwd: root, stdio: 'inherit' });
  return run.status ?? 1;
}

function publish(argv) {
  const values = flags(argv, { message: { type: 'string' }, platform: { type: 'string' }, rollout: { type: 'string' } });
  const message = values.message?.trim();
  if (!message || message.startsWith('--')) fail('usage: npm run ota:publish -- --message "what this update fixes" [--platform ios|android] [--rollout 10]');
  const platforms = parsePlatforms(values.platform ?? 'all');
  const rollout = values.rollout === undefined ? undefined : Number(values.rollout);
  if (rollout !== undefined && !(Number.isInteger(rollout) && rollout >= 1 && rollout <= 100)) fail('--rollout must be an integer from 1 to 100');

  const { results, dirty } = check(platforms);
  if (dirty.length) fail('refusing to publish with uncommitted changes: they would ship inside the update.');
  const blocked = results.filter((r) => !r.ota).map((r) => r.platform);
  if (blocked.length) fail(`refusing to publish: ${blocked.join(', ')} needs a store build (see above).`);
  const envIssues = [...new Set(results.flatMap((r) => envProblems(r.base)))];
  if (envIssues.length) fail(`refusing to publish: EXPO_PUBLIC_* env does not match the store build:\n  ${envIssues.join('\n  ')}`);

  const args = ['update', '--channel', CHANNEL, '--message', message, '--non-interactive'];
  if (platforms.length === 1) args.push('--platform', platforms[0]);
  if (rollout !== undefined && rollout < 100) args.push('--rollout-percentage', String(rollout));
  process.exit(eas(args));
}

function status() {
  const baselines = readBaselines();
  for (const platform of PLATFORMS) {
    const b = baselines[platform];
    console.log(b ? `${platform}: store build ${b.version} (${b.build}) runtime ${b.runtime}` : `${platform}: no store build recorded`);
  }
  const code = eas(['channel:view', CHANNEL, '--non-interactive']);
  process.exit(eas(['update:list', '--branch', CHANNEL, '--limit', '10', '--non-interactive']) || code);
}

function rollback(argv) {
  const values = flags(argv, { group: { type: 'string' }, embedded: { type: 'boolean' }, platform: { type: 'string' } });
  const platforms = parsePlatforms(values.platform ?? 'all');
  if (Boolean(values.group) === Boolean(values.embedded)) {
    fail('usage: npm run ota:rollback -- --group <update group id>   (republish the update before it)\n' +
      '       npm run ota:rollback -- --embedded [--platform ios|android]   (back to the store build bundle)');
  }
  if (values.group) {
    const args = ['update:rollback', values.group, '--message', `Roll back ${values.group}`, '--non-interactive'];
    if (platforms.length === 1) args.push('--platform', platforms[0]);
    process.exit(eas(args));
  }
  const baselines = readBaselines();
  const missing = platforms.filter((p) => !baselines[p]?.runtime);
  if (missing.length) fail(`${missing.join(', ')}: no store build recorded, so the runtime version is unknown.`);
  let code = 0;
  for (const platform of platforms) {
    code ||= eas(['update:roll-back-to-embedded', '--channel', CHANNEL, '--runtime-version', baselines[platform].runtime,
      '--platform', platform, '--message', 'Roll back to the store build bundle', '--non-interactive']);
  }
  process.exit(code);
}

const [command, ...rest] = process.argv.slice(2);
if (command === 'check') {
  const { results } = check(parsePlatforms(rest[0]));
  process.exit(results.every((r) => r.ota) ? 0 : 2);
} else if (command === 'record') {
  record(rest);
} else if (command === 'publish') {
  publish(rest);
} else if (command === 'status') {
  status();
} else if (command === 'rollback') {
  rollback(rest);
} else {
  fail('usage: node scripts/ota.mjs check [ios|android|all] | record ios|android [--artifact <path>] | publish --message "..." | status | rollback --group <id>|--embedded');
}
