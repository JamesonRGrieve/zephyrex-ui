<!-- SPDX-License-Identifier: AGPL-3.0-or-later -->

# Provenance

Component libraries are brought in as **byte-exact vendored copies** under
`src/vendor/<source>/`. The vendored files are **unmodified** — not reformatted,
not relicensed, not adapted. Provenance and licensure are recorded in the
`vendor:` import commit message for each source and summarized here.

Vendored code is deliberately **excluded** from this repo's formatter, linter,
Biome, and strict typecheck (so the do-not-modify rule holds); it is compiled by
Vitest / Storybook at runtime. Where a vendored file cannot work without editing
it, it is left as-is.

Stories and tests co-located next to each vendored component are **ours** (they
exercise the vendored component's props and behavior); the components themselves
are untouched. The `@/lib/utils` import used by several sources resolves via this
repo's `@/*` → `src/*` path alias to our `cn` helper — a config alias, not a code
edit.

## Vendored sources

| Source                              | License  | Upstream                                                                                | Components (`src/vendor/<dir>/`)                                                                                               |
| ----------------------------------- | -------- | --------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| **shadcn/ui** (new-york)            | MIT      | <https://github.com/shadcn-ui/ui> (registry <https://ui.shadcn.com/r/styles/new-york/>) | `shadcn/`: canonical primitives — button, card, badge, input, label, separator, switch, progress, alert, skeleton, scroll-area |
| **Motion Primitives** (ibelick)     | MIT      | <https://github.com/ibelick/motion-primitives> (`components/core/` + `hooks/`)          | `motion-primitives/`: full core set (33 components) + internal hooks (useClickOutside, usePreventScroll)                       |
| **Magic UI** (magicuidesign)        | MIT      | <https://github.com/magicuidesign/magicui> (`apps/www/registry/magicui/`)               | `magicui/`: full distinctive set (78); `tweet-card` + `client-tweet-card` vendored as-is (need react-tweet + network)          |
| **Vengeance UI** (Ashutoshx7)       | MIT      | <https://github.com/Ashutoshx7/VengenceUI> (`src/components/ui/`)                       | `vengeance/`: candy-button, flip-text, glow-border-card                                                                        |
| **Watermelon UI** (WatermelonCorp)  | MIT      | <https://github.com/WatermelonCorp/watermelon-platform> (`src/components/ui/`)          | `watermelon/`: progressive-blur, resilient-image, kbd                                                                          |
| **Aceternity UI** (Manu Arora)      | MIT      | <https://ui.aceternity.com/components> (registry `ui.aceternity.com/registry/`)         | `aceternity/`: spotlight, background-gradient, text-generate-effect                                                            |
| **Cult UI** (nolly-studio)          | MIT      | <https://github.com/nolly-studio/cult-ui> (`apps/www/registry/default/ui/`)             | `cult-ui/`: bg-animate-button, texture-button, gradient-heading                                                                |
| **Fancy** (danielpetho)             | MIT      | <https://github.com/danielpetho/fancy> (`src/fancy/components/text/`)                   | `fancy/`: breathing-text, typewriter, scramble-in                                                                              |
| **dynamic-form** (`@jgrieve/forms`) | AGPL-3.0 | <https://github.com/JamesonRGrieve/dynamic-form>                                        | `forms/`: linked dependency, re-exported                                                                                       |

More permissive/copyleft libraries are added the same way. Excluded on purpose
(paid / noncommercial / source-available, non-OSI): GSAP, React Bits, OriginKit,
Skiper UI, HorizonX, Animmaster Lib.

## Fetch record

Each source was last compared with, and refreshed from, its upstream on
**2026-11-23**. Files that differed were replaced with the upstream copy
byte for byte; the rest already matched.

| Source            | Upstream commit / registry   | Refreshed files                                                                                                                                                                                                                                                 |
| ----------------- | ---------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| shadcn/ui         | registry `styles/new-york`   | none (all match, modulo the registry's missing trailing newline)                                                                                                                                                                                                |
| Motion Primitives | `120f64f` (2026-09-28)       | none (all match)                                                                                                                                                                                                                                                |
| Magic UI          | `b0b2e49` (2026-11-17)       | animated-circular-progress-bar, client-tweet-card, code-comparison, cool-mode, dia-text-reveal, dot-pattern, dotted-map, file-tree, icon-cloud, magic-card, particles, pixel-image, ripple-button, smooth-cursor, tweet-card, typing-animation, warp-background |
| Vengeance UI      | `238ed97` (2026-11-23)       | candy-button                                                                                                                                                                                                                                                    |
| Watermelon UI     | `78338a9` (2026-11-23)       | none (all match)                                                                                                                                                                                                                                                |
| Aceternity UI     | registry `ui.aceternity.com` | none (all match, modulo trailing newline)                                                                                                                                                                                                                       |
| Cult UI           | `d71b142` (2026-10-28)       | bg-animate-button, gradient-heading, texture-button                                                                                                                                                                                                             |
| Fancy             | `adde0de` (2026-11-22)       | none (all match)                                                                                                                                                                                                                                                |

Upstream targets, which the vendor build depends on: Magic UI pins `cobe ^0.6.4`
and React 19; Motion Primitives still targets `motion ^11` and React 18.
