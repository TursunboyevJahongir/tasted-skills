# `expo-ota` (OTA updates for Expo / React Native apps: OTA or store build?)

[🇺🇿 O'zbekcha](../../mobile/expo-ota.md) | **🇬🇧 English** | [🇷🇺 Русский](../../ru/mobile/expo-ota.md)

- **Source:** [skills/expo-ota/SKILL.md](../../../skills/expo-ota/SKILL.md)
- **Category:** `Mobile` *(Expo / React Native, EAS Update, `expo-updates`)*
- **Type:** `Skill` *(`SKILL.md` + `references/setup.md` + one Node script `scripts/ota.mjs`, no extra packages)*
- **Quality Score:** **8.5 / 10**
- **How Often Needed:** **4.0 / 10**
- **Recommended Scope:** `Global (-g)`
- **In use since:** `2026-12-12`
- **Current Status:** `✅ Using` *(set up and tested in one production Expo app; linked into every global agent environment)*

---

## 1. What is it and how does it work?

> [!IMPORTANT]
> **In Plain Words (Main Job & Value):** When a small bug turns up, you can get the fix to users in minutes instead of waiting days for App Store / Google Play review — but only if the change is in JavaScript or assets. If native code changed, an OTA update breaks the app. `expo-ota` does not leave that call to the AI's guess: it compares the native project's fingerprint (hash) with the last store build and answers `OTA` or `FULL BUILD`, publishes and rolls back through safe commands, and asks the owner for approval at every step that reaches users.

The skill has 3 parts:

1. **`SKILL.md` (~85 lines) — the workflow:**
   - **Decide:** `npm run ota:check` → `VERDICT: OTA | FULL BUILD | MIXED`. No recorded store build means `FULL BUILD` (nobody can receive an OTA yet).
   - **Publish:** a committed fix, a clean working tree, tests, OTA only for bugfixes/copy/small UI (new features, payments and permission flows go through store review — Apple 2.5.2), then **an explicit "yes" from the owner** and `ota:publish` (optionally `--rollout 10`).
   - **Roll back:** republish the previous update (`--group`) or return to the bundle inside the store build (`--embedded`).
   - **After every store build:** `ota:record -- <platform> --artifact <.aab|.ipa|.xcarchive>`.
2. **`references/setup.md` — one-time setup:** `expo-updates`, `runtimeVersion: { policy: "fingerprint" }`, EAS project and channel, `configuration:syncnative` for bare apps (no `expo prebuild`), checking the runtime embedded in a Release build, and the limits to tell the owner (code signing is paid-plan only, MAU limits).
3. **`scripts/ota.mjs` (~400 lines) — the deterministic part:**
   - `check`: current fingerprint vs `ota/store-builds.json`; names the changed native files via `git` (uncommitted and new files too); on OTA it lists the commits the update would carry.
   - `record --artifact`: reads the runtime embedded in a finished AAB/IPA/archive and compares it with the current tree — refuses on mismatch.
   - `publish`: re-checks and **refuses** on a dirty tree, native changes, or `EXPO_PUBLIC_*` values that differ from the store build (only hashes are stored) or point at `http://` / `localhost` / staging.
   - `status`, `rollback`; `eas-cli` is pinned (`28.2.0`); the channel comes from the app config (override with `OTA_CHANNEL`).

---

## 2. How good and how bad is it?

### Strengths
- **The decision is computed, not guessed:** OTA vs store build is settled by the `@expo/fingerprint` hash — "this change looks JS-only" mistakes cannot slip through.
- **Catches mistakes before they ship:** uncommitted files leaking into the update, publishing with a local `.env` (`localhost` API), and recording the wrong build as the baseline are all blocked in the script.
- **Works for both bare and CNG (managed):** reads version/build from native files or `app.json`; finds the app folder by itself.
- **Clear hotfix rule:** quick bugfixes between releases go OTA, native changes go to the store — and the AI checks it every time.

### Weaknesses and Cost
- **EAS Update only:** other OTA services (self-hosted `expo-updates` servers, CodePush replacements) are not supported.
- **First OTA only after the next store build:** builds made before setup cannot take updates — an Expo limitation.
- **In bare apps every version bump changes the runtime:** an OTA reaches the users of one store build; a fix for an older build is published from its `release/*` commit.
- **Does not build the store binary:** building, signing and uploading the AAB/archive stays with the project's own release process.

---

## 3. Security and Pre-Installation Sanitization

- **Risk Level:** `Low` *(no hooks, no telemetry; the script only calls `git`, `unzip` and `npx eas-cli@28.2.0`; network access is limited to EAS commands, which run only after the owner approves)*
- **Audited Points:** frontmatter and triggers, every command, `skillshare audit` (`MEDIUM 10/100`, no CRITICAL — due to `interpreter` commands), env values stored only as `sha256` hashes.
- **Sanitization done before publishing to the public catalog:**
  1. Removed the project name, Expo project ID, Apple team IDs and personal paths.
  2. Turned project-specific rules into generic settings: channel (`OTA_CHANNEL` / app config), env exclusions (`OTA_ENV_IGNORE`), automatic app-folder discovery, automatic iOS project-name detection.
  3. Added `license: MIT`; stated that an app's own OTA rules take precedence.

---

## 4. How much do we need it and how does it fit our stack?

- No overlap with existing skills: [animate-expo](animate-expo.md) — animation, [agent-device](agent-device.md) — on-device testing, `expo-ota` — the release/update layer.
- Checking the fix on a simulator or phone with [agent-device](agent-device.md) before an OTA is recommended.
- If a project ships its own, more detailed OTA skill (for example under `.claude/skills/`), that one wins — this is how trigger collisions are resolved.

---

## 5. Which areas and tasks is it useful for?

- **When to use:** adding OTA to an Expo / React Native app; "can this fix ship OTA or does it need the store?"; quick hotfixes between releases; rolling back a bad OTA; recording each store build's runtime.
- **When not to use:** pure native (Swift/Kotlin) apps, plain React Native without Expo, or when an OTA service other than EAS Update is used.

---

## 6. Status and Work History

| Date | Action | Status | Notes (was it used, where it was tested, what was stripped) |
|---|---|---|---|
| 2026-12-12 | Set up and tested in a production Expo app (bare, Expo SDK 57), then published as a generic skill | `✅ Using` | The runtime embedded in iOS and Android Release builds matched `ota:check`; a Release simulator build got `NoUpdateAvailable` from EAS. The script was tested in copies as both bare and CNG: `check`, `record --artifact` (match/mismatch), env refusal, `publish`/`status`/`rollback` arguments. `skillshare audit`: `MEDIUM 10/100`. Private IDs and names removed. |
