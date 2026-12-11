---
name: expo-ota
description: >-
  Over-the-air updates (EAS Update / expo-updates) for Expo and React Native apps: set
  them up, decide by native fingerprint whether a change can ship OTA or needs a store
  build, publish an approved OTA, raise its rollout, roll back a bad one, and record each
  store build. Use for "OTA", "hotfix", "EAS Update", "expo-updates", "OTA qo'sh",
  "OTA qil", "OTA chiqar", "hotfix chiqar", "OTA mi yoki store mi", "store kerakmi",
  "rollback qil", "OTA buzdi". Not for building or uploading store builds themselves.
license: MIT
---

# Expo OTA updates

One rule carries everything: **a JS update runs only on builds with the same native
code.** With `runtimeVersion: { policy: "fingerprint" }` the runtime is a hash of the
native project, so the tool decides OTA vs store build, never a guess.

The bundled `scripts/ota.mjs` does the deterministic work. It lives in the app as
`scripts/ota.mjs` with these npm scripts:
`ota:check`, `ota:record`, `ota:publish`, `ota:status`, `ota:rollback`
(`node scripts/ota.mjs <command>`). If the app has no copy yet, set up first.
If the app has its own OTA rules or skill (AGENTS.md, `.claude/skills/*`), they win over
this file.

## Set up (once per app)

Follow [references/setup.md](references/setup.md): expo-updates, fingerprint runtime,
EAS project and channel, native config for bare apps, the script and a short rules
section in the app's AGENTS.md. Publishing anything is a later, separate decision.

## Decide: OTA or store build

Run `npm run ota:check` in the app folder. It compares the current fingerprint with the
last recorded store build and prints `VERDICT:`
- `OTA`: only JS/assets changed since that build.
- `FULL BUILD`: native code differs; it lists the changed native files. The fix waits for
  a store build. Do not revert native work that belongs to the fix to force an OTA.
- `MIXED`: one platform can take an OTA; ask the owner whether to publish only that one.
- No recorded build means `FULL BUILD`: nobody can receive an OTA yet.

## Publish a fix

1. The fix is committed and merged the way the repo works; publish from that commit.
2. `npm run ota:check` says `OTA`. Read the diff it prints: everything in it ships, not
   only the fix. OTA is for bugfixes, crash fixes, copy and small UI corrections. New
   features, payments and permission flows go through store review (Apple 2.5.2 / Play).
3. Run the app's tests and check the fix on a simulator or device.
4. The tree must be clean: an update bundles the working tree. If the dirt is someone
   else's work in progress, do not stash or discard it; ask the owner.
5. **Ask the owner and wait for a clear yes in this conversation.** Show the target store
   build (version, build, runtime), what ships, the rollout (100% for a small hotfix,
   `--rollout 10` for riskier ones) and the exact command.
6. `npm run ota:publish -- --message "<what it fixes>" [--platform ios|android] [--rollout N]`.
   It re-checks, refuses dirty trees, native changes and `EXPO_PUBLIC_*` values that differ
   from the store build or point at http/localhost/staging. On an env refusal, report the
   key names (never values) and ask; do not edit env files to force it.
7. `npm run ota:status`; report the update group ID. Users get it on the next cold start
   after the download (with `fallbackToCacheTimeout: 0`, usually the second launch).
   Raise a partial rollout only on the owner's word:
   `npx --yes eas-cli@<pinned> update:edit <group-id> --rollout-percentage 100 --non-interactive`.

## Roll back

1. `npm run ota:status` to find the newest update group on the channel.
2. Offer the owner, then wait for a yes:
   - `npm run ota:rollback -- --group <latest-group-id>`: republish the update before it;
   - `npm run ota:rollback -- --embedded [--platform p]`: back to the bundle inside the
     recorded store build.
3. Run it, confirm with `npm run ota:status`, then fix forward.

## After every store build

Right after building, from the exact tree that was built:
`npm run ota:record -- ios|android --artifact <.aab | .apk | .ipa | .xcarchive>`, then
commit `ota/store-builds.json`. It refuses if the runtime inside the artifact differs from
the tree. Until that build is live in the store an OTA against it reaches nobody; a fix
for the previous live build is published from that build's release commit.

## Never

- Publish, change a rollout or roll back without the owner's yes in this conversation.
- Call `eas update` directly: it skips every check above.
- Run `npx expo prebuild` in an app whose `ios/` and `android/` are committed and edited
  by hand: it regenerates them and drops the custom work.
- Print env values; name keys only.
