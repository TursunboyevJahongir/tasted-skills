# Setting up OTA updates in an Expo app

Run from the app folder (the one with `app.json` / `app.config.*`). Read the repo's
AGENTS.md and git state first; work on a branch.

## 1. Which workflow

- **CNG (managed):** `ios/` and `android/` are generated (git-ignored). Native config comes
  from the app config at prebuild/EAS Build time.
- **Bare:** `ios/` and `android/` are committed. If they hold hand-made changes (extra
  targets, signing, privacy manifests), **never run `npx expo prebuild`**: it regenerates
  both folders and drops that work. Write updates config with `configuration:syncnative`
  (step 4).

## 2. Install and configure

```bash
npx expo install expo-updates
```

App config (`expo` key):

```json
"runtimeVersion": { "policy": "fingerprint" },
"updates": {
  "enabled": true,
  "url": "https://u.expo.dev/<projectId>",
  "checkAutomatically": "ON_LOAD",
  "fallbackToCacheTimeout": 0,
  "requestHeaders": { "expo-channel-name": "production" }
}
```

`fallbackToCacheTimeout: 0` never delays startup (offline launch stays fast); an update
applies on the next cold start after it downloads.

## 3. EAS project and channel

1. The owner signs in: `npx eas-cli@latest login` (their password, their terminal).
2. Ask which Expo account owns the project, then
   `npx eas-cli@latest init --account <account> --non-interactive --force`.
   It writes `extra.eas.projectId` and `owner`, and may also write a resolved copy of the
   whole config (plugin output, extension targets) into `app.json`: diff it and keep only
   `projectId`, `owner` and the `updates.url`.
3. `npx eas-cli@latest channel:create production --non-interactive`. A new channel can
   answer 404 to apps for a couple of minutes.
4. Minimal `eas.json`:
   ```json
   { "cli": { "version": ">= 16.0.0", "appVersionSource": "local" },
     "build": { "production": { "channel": "production" } } }
   ```

## 4. Native config (bare only)

```bash
npx expo-updates configuration:syncnative --platform ios --workflow generic
npx expo-updates configuration:syncnative --platform android --workflow generic
cd ios && pod install
```

Expect only updates keys in `Expo.plist`, `AndroidManifest.xml` and `strings.xml`
(`file:fingerprint` runtime, URL, channel header, enabled). Revert anything else.

## 5. Script and rules

1. Copy this skill's `scripts/ota.mjs` to the app's `scripts/ota.mjs` and add npm scripts
   `ota:check`, `ota:record`, `ota:publish`, `ota:status`, `ota:rollback`
   (`node scripts/ota.mjs <command>`).
2. If a key such as a build number is set per store build only, list it in
   `OTA_ENV_IGNORE` (for example in the npm script) so the env check does not refuse
   every OTA.
3. Add a short section to the app's AGENTS.md: decide with `npm run ota:check`; publish only
   with the owner's yes; record every store build with `ota:record --artifact`; never
   prebuild (bare). Point to this skill instead of copying it.

## 6. Verify before relying on it

1. `npx expo-updates fingerprint:generate --platform ios` twice gives the same hash.
2. Build a Release app and compare its embedded runtime with `npm run ota:check`:
   iOS `<App>.app/EXUpdates.bundle/fingerprint`, Android
   `android/app/build/generated/assets/createReleaseUpdatesResources/fingerprint`.
3. Launch the Release build with logs (iOS:
   `xcrun simctl spawn <udid> log stream --predicate 'subsystem == "dev.expo.modules"'`).
   Expect `NoUpdateAvailable`, not an error, and a normal start.
4. Before the first real OTA: one test update on a TestFlight / internal-testing build,
   checked on a device, with a rollback tried.

## Limits worth telling the owner

- Only store builds made after this setup can receive OTAs.
- In bare apps a version/build bump changes the native files, so each store build gets
  its own runtime; an OTA reaches users of one store build.
- EAS Update code signing is a paid-plan feature (Production/Enterprise); without it,
  whoever controls the Expo account can ship JS to users. Protect that account.
- Every launch check counts toward the plan's monthly active users, even with no update.
- `EXPO_PUBLIC_*` values are inlined from the machine that publishes; that is why the
  script compares them with the recorded store build.
