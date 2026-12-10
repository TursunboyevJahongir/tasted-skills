---
name: ui-microinteractions
description: >
  Add or polish tactile UI microinteractions, native mobile feel, and refined menus/settings across Web and React Native / Expo: spring press, immediate touch-down feedback, sliding tab/segment highlights, tabular-nums counters, expanding cards/accordions, icon morphing, directional transitions, animated sorting/filtering, drag displacement, interruptible motion, animated undo, trigger-anchored menus, safe-triangle submenus, concentric nested corners, tiered haptics, native swipe-back/detent sheets/scroll-to-top, and desktop-pointer-only magnetic/spotlight/hover-expand effects. Use when asked to make an interface feel native, crisp, tactile, or less static/abrupt, or when refining controls, menus, settings, lists, and feedback states.
license: MIT
---

# UI Microinteractions & Tactile Feel

Same layout, same palette — **motion, native gesture tracking, and micro-craft are what separate premium interfaces from abrupt ones.** Apply these patterns selectively where they confirm intent, preserve spatial continuity, or eliminate jarring jumps.

## Boundaries & Compatibility

- **`impeccable` owns visual design:** fix hierarchy, spacing, typography, color, and state clarity *before* adding motion. Never mask weak layout with animation.
- **`animate-expo` owns React Native / Expo runtime rules:** on mobile, follow its frequency gate, UI-thread/worklet rules, spring configs, and device verification discipline.
- **`mobile-native` owns mobile web / PWA CSS & viewport fixes:** use it for phone browser touch/viewport behavior.
- **`shared-element-transitions` owns hero / container transforms:** use it when cards, posters, or avatars transition into detail screens or media viewers.
- **Admin panels:** prioritize speed and clarity over ornament; skip decorative pointer effects (`05`, `06`) and keep transitions near-instant.

## Non-Negotiable Rules

1. **Instant Touch-Down Reaction:** Controls must react the moment the finger or pointer lands (`onPressIn` / `:active`), never waiting for tap release.
2. **Native-First Primitives:** On mobile, prefer native stack transitions, native tabs (`NativeTabs`), and native detent sheets (`formSheet`) over custom JS reimplementations.
3. **Platform & Pointer Gate:** Desktop-pointer patterns (`05 Magnetic buttons`, `06 Mouse spotlight`, `08 Hover-expanding buttons`, `15 Safe triangle`) MUST be gated behind `@media (hover: hover) and (pointer: fine)` on web and NEVER implemented on touch-only mobile.
4. **GPU-Safe Properties Only:** Animate `transform` and `opacity`. The only safe layout exception is an out-of-flow, `position: absolute` indicator with no children (sliding tab pill or progress fill), or FLIP / Reanimated layout transitions (`LinearTransition`). Never animate `elevation`, box-shadow blur, or Android `BlurView` intensity frame-by-frame.
5. **Interruptible by Default:** Retarget smoothly from the current in-flight state (CSS transitions, springs, or Reanimated `withSpring` + `cancelAnimation`). Never lock controls until an animation finishes or snap-jump mid-transition.
6. **Reduced Motion Ships Together:** Always wire `@media (prefers-reduced-motion: reduce)` (web) or `useReducedMotion()` (RN/Expo). Disable scale/slide displacement under reduced motion while preserving crisp color, border, and focus feedback.
7. **Zero Digit Jitter:** Any animated counter (`03`) MUST use `font-variant-numeric: tabular-nums` (web) or `fontVariant: ['tabular-nums']` (RN).
8. **Frequency Discipline:** Keep 100+/day actions (press feedback, row selection) subtle (`<= 150ms` or instant), and NEVER add sliding screen transitions to peer bottom/top navigation tabs.

## Pattern Catalog (15 Motion Microinteractions)

| # | Pattern | Surface | Core Mechanics (Web & RN/Expo) |
|---|---|---|---|
| **01** | **Button press** | Web, Mobile | Scale to `0.96` on press-in and spring back (`transition: transform 160ms` / Reanimated spring). Omit scale under reduced motion; retain opacity/color state. |
| **02** | **Sliding tab / segment indicator** | Web, Mobile | Animate position + width together on a single shared background pill (FLIP / Motion `layoutId` on web; measured `translateX` + `width` on RN) instead of snapping backgrounds. |
| **03** | **Number counter** | Web, Mobile | Count smoothly to new KPIs, scores, or selection totals using `tabular-nums`. Skip counting under reduced motion. |
| **04** | **Expanding cards / accordions** | Web, Mobile | Grow smoothly from current bounds instead of abrupt mount/unmount (CSS grid `0fr -> 1fr` or FLIP on web; Reanimated `LinearTransition.springify()` on RN). |
| **05** | **Magnetic buttons** | Desktop only | Subtle cursor lean (`max offset <= 10px`), gated by `(hover: hover) and (pointer: fine)`; spring back to `0` on `pointerleave`. |
| **06** | **Mouse spotlight** | Desktop only | Subtle radial glow following `--mx`/`--my` pointer coordinates on dark or elevated cards, gated by `(hover: hover) and (pointer: fine)`. |
| **07** | **Icon morphing** | Web, Mobile | Rotate/morph bars (`+/-45deg`, `200-300ms`) or rotate a single chevron `0deg <-> 180deg` instead of swapping separate icons abruptly. |
| **08** | **Expanding action buttons** | Desktop + Keyboard | Circular `+` action pill expands horizontally to reveal its label on `:hover` and `:focus-visible`; keep an explicit visible label or clear `aria-label` on touch. |
| **09** | **Directional slide transitions** | Web, Mobile | Match slide direction to navigation intent (`Next` slides forward, `Back` reverses). Never use directional slides on peer bottom tabs. |
| **10** | **Animated sorting / filtering** | Web, Mobile | Items glide smoothly to their updated positions when order or filter changes (FLIP / `layout` / Reanimated `LinearTransition` or `itemLayoutAnimation`). |
| **11** | **Drag-and-drop displacement** | Web, Mobile | Neighboring rows shift smoothly in real time while dragging (never rigid overlap until drop); include clean cancel and finalize behavior. |
| **12** | **Interruptible animations** | Web, Mobile | Rapid repeat taps or reverse gestures retarget immediately from current progress without queuing, blocking, or snapping. |
| **13** | **Animated undo / restore** | Web, Mobile | Removing an item animates it out and surfaces a floating Undo toast; clicking Undo smoothly animates the item back into its original slot. |
| **14** | **Trigger-anchored menus & popovers** | Web, Mobile | Scale/fade open directly from the trigger button's anchor (`transform-origin` / measured origin rect), never popping out of screen or element center. |
| **15** | **Safe triangle for hover submenus** | Desktop only | Project an aim-prediction triangle from the pointer vertex to the submenu's near edge so diagonal mouse movement across adjacent rows does not snap the submenu closed. |

## Native Mobile Feel & Tactile Baseline

- **Gesture-tracked swipe-back:** Interactive drag-to-go-back continuously follows the thumb halfway and settles or cancels smoothly rather than snapping; allow full-screen drag where no horizontal pager conflicts.
- **Tap active tab / status bar to scroll to top:** Tapping the already-active tab (or the iOS status bar via `scrollsToTop`) smoothly scrolls the active feed back to the top.
- **Detent bottom sheets for quick actions:** Open quick actions halfway in a draggable bottom sheet (expandable to full height, smooth drag-to-dismiss settle) instead of pushing a full new screen.
- **Tiered haptics (Mobile):** Map feedback intensity to action weight — soft selection tick (`selectionAsync`) on pickers/scrubbers, light impact (`impactAsync`) on primary taps, notification pulse (`notificationAsync`) on save/completion.
- **Right keyboard & zero zoom:** Set exact `keyboardType` (e.g., `emailAddress` for `@` and `.`), disable auto-capitalize and autocorrect on emails/codes/handles, and keep web inputs `>= 16px` so mobile browsers never auto-zoom.

## Menus, Popovers & Settings Polish

- **Concentric nested corners:** Compute inner hover/item radius as `innerRadius = outerRadius - paddingGap` (e.g., `12px - 4px = 8px`) so nested curves align cleanly without pinched corners.
- **Row rhythm & unified iconography:** Keep menu/settings row heights uniform (`>= 36px` desktop, `>= 44px` touch), use one icon family with consistent stroke weight, and right-align compact shortcut glyphs (`⌘R`) in muted text.
- **Inline toggles over sub-screens:** Use a 1-tap inline Switch for binary on/off preferences instead of pushing a sub-screen (`>`).
- **Identity & grouped scanning in Settings:** Put an account summary card (avatar, name, identifier) at the top and split long flat lists into titled grouped cards.
- **Isolate destructive actions:** Move `Delete` or `Log out` to the bottom in its own separated card or below a divider in semantic danger red.

## Verification Checklist

- **5 Native Tests (Mobile):** (1) Drag back halfway — follows thumb without snapping; (2) Tap active tab / status bar — scrolls to top; (3) Drag sheet halfway — settles without jank; (4) Tap text input — right keyboard, zero viewport zoom; (5) Press and hold button — reacts on finger-down, not release.
- **Interruption & Input Edge Cases:** Rapid-tap triggers and reverse mid-flight (`12`); check `:focus-visible` (`08`) and pointer-only media queries (`05`, `06`, `15`) on web.
- **Reduced Motion & Real Device:** Toggle OS Reduced Motion (`prefers-reduced-motion` / iOS Reduce Motion / Android Animator scale) and verify on simulator/device/browser rather than static code review alone.
