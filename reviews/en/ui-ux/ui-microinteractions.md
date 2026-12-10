# `ui-microinteractions` (Tactile UI Microinteractions & Native Feel)

[🇺🇿 O'zbekcha](../../ui-ux/ui-microinteractions.md) | **🇬🇧 English** | [🇷🇺 Русский](../../ru/ui-ux/ui-microinteractions.md)

- **Source:** [skills/ui-microinteractions/SKILL.md](../../../skills/ui-microinteractions/SKILL.md)
- **Category:** `UI/UX` *(Tactile microinteractions, native mobile feel, and menu/settings polish for Web and React Native / Expo)*
- **Type:** `Skill` *(single compact `SKILL.md` — ~70 lines, `0` scripts, `0` external dependencies)*
- **Quality Score:** **9.0 / 10**
- **How Often Needed:** **8.0 / 10**
- **Recommended Scope:** `Global (-g)`
- **Active Since:** `2026-12-10`
- **Current Status:** `✅ Using` *(synced globally across all agent environments and sanitized for public release)*

---

## 1. What It Is and How It Works

> [!IMPORTANT]
> **In Plain Words (Main Job & Value):** With the exact same layout and color palette, an interface can still feel either "abrupt and stiff" or "native and crisp." `ui-microinteractions` brings instant finger-down feedback, sliding tab pills, jitter-free `tabular-nums` counters, gesture-tracked swipe-back, detent bottom sheets, tiered haptics, and refined menus/settings to both Web and Expo / React Native — without bloated report templates or trigger collisions with our existing design and animation skills.

Structured as a single `70`-line `SKILL.md`, the skill operates around **4 core pillars**:

1. **8 Non-Negotiable Rules:**
   - **Instant Touch-Down Reaction:** Controls must react the moment a finger or pointer lands (`onPressIn` / `:active`), never waiting for release.
   - **Native-First Primitives:** On mobile, prefer native stack transitions, `NativeTabs`, and native `formSheet` detent sheets over custom JS reimplementations.
   - **Platform & Pointer Gate:** Desktop-only patterns (`05 Magnetic buttons`, `06 Mouse spotlight`, `08 Hover-expanding buttons`, `15 Safe triangle`) MUST be gated behind `@media (hover: hover) and (pointer: fine)` on web and never shipped on touch-only mobile.
   - **GPU-Safe Properties Only:** Animate `transform` and `opacity` (with layout exceptions strictly limited to childless `position: absolute` indicators or FLIP / Reanimated `LinearTransition`). Never animate `elevation`, box-shadow blur, or Android `BlurView` intensity frame-by-frame.
   - **Interruptible by Default:** Rapid repeat taps or mid-flight gesture reversals retarget smoothly from current progress (`withSpring` + `cancelAnimation` / CSS transitions) without locking controls or snapping.
   - **Reduced Motion Ships Together:** Always wire `@media (prefers-reduced-motion: reduce)` (web) or `useReducedMotion()` (RN/Expo) to disable scale/slide displacement while keeping crisp color, border, and focus cues.
   - **Zero Digit Jitter:** Any animated counter MUST use `font-variant-numeric: tabular-nums` (web) or `fontVariant: ['tabular-nums']` (RN).
   - **Frequency Discipline:** Keep 100+/day actions subtle (`<= 150ms` or instant) and never add sliding screen transitions to peer bottom/top navigation tabs.
2. **15-Pattern Motion Catalog:**
   - Button press (`0.96` spring), sliding tab/segment pill (`layoutId` / measured `translateX` + `width`), `tabular-nums` number counter, expanding cards/accordions (`0fr -> 1fr` / `LinearTransition.springify()`), desktop-only magnetic buttons & mouse spotlight, icon morphing (`+/-45deg`, chevron `0deg <-> 180deg`), hover-expanding `+` action buttons, directional slide transitions (`Next`/`Back`), animated sort/filter, real-time drag displacement, interruptible retargeting, animated undo/restore, trigger-anchored menus/popovers (`transform-origin`), and desktop `Safe triangle` hover submenus.
3. **Native Mobile Feel & Menu/Settings Craft:**
   - **Mobile tactile baseline:** Gesture-tracked swipe-back that follows the thumb halfway without snapping, tap active tab / status bar (`scrollsToTop`) to scroll back to top, draggable detent bottom sheets for quick actions, tiered haptics (`selectionAsync`, `impactAsync`, `notificationAsync`), exact `keyboardType` + `>= 16px` zero-zoom web inputs.
   - **Menus, Popovers & Settings:** Concentric nested corners (`innerRadius = outerRadius - paddingGap`), uniform row rhythm (`>= 36px` desktop, `>= 44px` touch) with unified iconography and muted shortcut glyphs, 1-tap inline Switch toggles instead of sub-screen pushes, grouped Settings cards topped by an account summary card, and isolated destructive actions (`Delete` / `Log out`).
4. **Verification Checklist:**
   - **5 Native Tests (Mobile):** (1) Drag back halfway — follows thumb cleanly; (2) Tap active tab / status bar — scrolls to top; (3) Drag sheet halfway — settles smoothly; (4) Tap text input — right keyboard, zero viewport zoom; (5) Press and hold button — reacts on finger-down, not release.
   - Also checks rapid-tap interruption (`12`), `:focus-visible` (`08`), pointer-only media queries (`05`, `06`, `15`), and OS Reduced Motion on real simulators/devices/browsers.

---

## 2. Strengths and Weaknesses

### Strengths
- **Compact context footprint:** Just ~70 lines in one `SKILL.md` — `0` scripts, `0` auxiliary files, and zero multi-table report bloat.
- **Dual-platform Web + Expo / React Native mechanics:** Lists concrete implementation primitives for both Web (CSS / FLIP / Motion) and RN/Expo (Reanimated / `LinearTransition` / native primitives) side by side.
- **Explicit non-overlapping boundaries:** Delegates visual design to `impeccable`, RN runtime rules to `animate-expo`, mobile web viewport fixes to `mobile-native`, and hero transitions to `shared-element-transitions`.
- **Testable verification gates:** Replaces vague "make it feel nice" guidance with 5 concrete mobile native tests plus reduced-motion and interruption checks.

### Weaknesses and Cost
- **Not a layout/hierarchy fixer:** Broken spacing, contrast, or typography must be fixed with [impeccable](impeccable.md) first; motion never rescues weak structure.
- **Requires restraint on admin panels:** Speed-first admin interfaces must explicitly skip decorative pointer effects (`05`, `06`) and keep transitions near-instant.

---

## 3. Security & Pre-Install Sanitization

- **Risk Level:** `Low` *(pure Markdown instructions; `0` scripts, `0` hooks, `0` network calls, `0` telemetry)*
- **Inspected Surface:** `SKILL.md` frontmatter, all sections, references, and `skillshare audit` (`No issues found`, `0` warnings).
- **Pre-publish sanitization applied:**
  1. Added `license: MIT` to the YAML frontmatter.
  2. Genericized the internal admin-panel example (`Admin panels:`) so no private project name appears in the public repository.

---

## 4. Fit & Compatibility with Our Existing Stack

Fills an exact gap across our UI and mobile skills with clean separation of duties:

| Skill | Owned Surface | Relationship with `ui-microinteractions` |
|---|---|---|
| [**impeccable**](impeccable.md) | Visual design, hierarchy, color, typography, contrast | Sets the visual foundation; `ui-microinteractions` layers tactile controls, menu/settings polish, and the 15 motion patterns on top |
| [**animate-expo**](../mobile/animate-expo.md) | Expo / React Native `Reanimated` worklets & spring physics | Owns RN/Expo runtime and frame-budget rules; `ui-microinteractions` explicitly defers to it on mobile |
| [**mobile-native**](../mobile/mobile-native.md) | Mobile web / PWA CSS & viewport fixes (`dvh`, `safe-area`, `16px`) | Handles phone-browser CSS quirks; `ui-microinteractions` complements it with interaction physics and desktop pointer gating |
| `shared-element-transitions` | Card-to-detail hero / container transforms | Owns cross-screen hero transitions; `ui-microinteractions` handles in-place component micro-motion |

**Why this succeeds where rejected [animate](animate.md) and [make-interfaces-feel-better](make-interfaces-feel-better.md) failed:**
- `animate` collided with `impeccable` on auto-triggers and covered Web only.
- `make-interfaces-feel-better` spanned `6` files, duplicated `impeccable` rules, and forced bloated 4-table review outputs (clashing with `ponytail`).
- `ui-microinteractions` unifies Web + Expo/RN tactile craft in a single concise file while respecting every peer skill's boundaries.

---

## 5. When to Use (and When Not To)

- **When to use:** Polishing buttons, segmented tabs, expanding cards/accordions, trigger-anchored menus/popovers, Settings screens, animated sort/filter/Undo lists, detent sheets, and native mobile gestures on Web or Expo/React Native.
- **When not to use:** Before fixing broken visual hierarchy/layout with [impeccable](impeccable.md), or when someone tries to add decorative pointer-tracking effects (`05`, `06`) to speed-critical admin panels.

---

## 6. Status & Action History

| Date | Action | Status | Notes |
|---|---|---|---|
| 2026-12-10 | `SKILL.md` inspection, `skillshare audit` (`0` issues), and sanitized public release | `✅ Using` | Genericized the admin-panel example, added `license: MIT`, published under `skills/ui-microinteractions/SKILL.md`, and documented across `uz`/`en`/`ru`. |
