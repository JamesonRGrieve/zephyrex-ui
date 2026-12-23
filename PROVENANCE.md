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

| Source                              | License  | Upstream                                                                                     | Components (`src/vendor/<dir>/`)                                                                                                                                                          |
| ----------------------------------- | -------- | -------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **shadcn/ui** (new-york)            | MIT      | <https://github.com/shadcn-ui/ui> (registry <https://ui.shadcn.com/r/styles/new-york/>)      | `shadcn/`: every `registry:ui` item the new-york style serves (54), plus its `hooks/use-mobile` and `hooks/use-toast`. Items only published for the v4 styles are not vendored            |
| **Motion Primitives** (ibelick)     | MIT      | <https://github.com/ibelick/motion-primitives> (`components/core/` + `hooks/`)               | `motion-primitives/`: full core set (33 components) + internal hooks (useClickOutside, usePreventScroll)                                                                                  |
| **Magic UI** (magicuidesign)        | MIT      | <https://github.com/magicuidesign/magicui> (`apps/www/registry/magicui/`)                    | `magicui/`: full distinctive set (80, `dither` + `floating-3d-particles` from `2e61cc2`); `tweet-card` + `client-tweet-card` vendored as-is (need react-tweet + network)                  |
| **Vengeance UI** (Ashutoshx7)       | MIT      | <https://github.com/Ashutoshx7/VengenceUI> (`src/components/ui/`)                            | `vengeance/`: 69 components + `hooks/use-outside-click`, listed under _Vengeance UI components_ below                                                                                     |
| **Watermelon UI** (WatermelonCorp)  | MIT      | <https://github.com/WatermelonCorp/watermelon-platform> (`src/components/ui/`)               | `watermelon/`: progressive-blur, resilient-image, kbd, file-explorer (+ its `lib/hugeicons` re-exports)                                                                                   |
| **Aceternity UI** (Manu Arora)      | MIT      | <https://ui.aceternity.com/components> (registry `ui.aceternity.com/registry/`)              | `aceternity/`: every free (MIT) component the registry serves (111), including the canvas, WebGL and Three.js effects; Pro-tier blocks are not vendored                                   |
| **Cult UI** (nolly-studio)          | MIT      | <https://github.com/nolly-studio/cult-ui> (`apps/www/registry/default/ui/`)                  | `cult-ui/`: 91 of the registry's components so far (in progress: those needing no new dependency first)                                                                                   |
| **Fancy** (danielpetho)             | MIT      | <https://github.com/danielpetho/fancy> (`src/fancy/components/`, `src/hooks/`, `src/utils/`) | `fancy/`: every component (45: text, blocks, physics, image, filter, background, carousel), flattened by file name, plus the hooks and utils they import (`fancy/hooks/`, `fancy/utils/`) |
| **dynamic-form** (`@jgrieve/forms`) | AGPL-3.0 | <https://github.com/JamesonRGrieve/dynamic-form>                                             | `forms/`: linked dependency, re-exported                                                                                                                                                  |

More permissive/copyleft libraries are added the same way. Excluded on purpose
(paid / noncommercial / source-available, non-OSI): GSAP, React Bits, OriginKit,
Skiper UI, HorizonX, Animmaster Lib.

## Fetch record

Each source was last compared with, and refreshed from, its upstream on
**2026-11-23**. Files that differed were replaced with the upstream copy
byte for byte; the rest already matched.

| Source            | Upstream commit / registry   | Refreshed files                                                                                                                                                                                                                                                 |
| ----------------- | ---------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| shadcn/ui         | registry `styles/new-york`   | none changed (registry content lacks a trailing newline); the other 43 new-york items newly vendored                                                                                                                                                            |
| Motion Primitives | `120f64f` (2026-09-28)       | none (all match)                                                                                                                                                                                                                                                |
| Magic UI          | `b0b2e49` (2026-11-17)       | animated-circular-progress-bar, client-tweet-card, code-comparison, cool-mode, dia-text-reveal, dot-pattern, dotted-map, file-tree, icon-cloud, magic-card, particles, pixel-image, ripple-button, smooth-cursor, tweet-card, typing-animation, warp-background |
| Vengeance UI      | `238ed97` (2026-11-23)       | candy-button; 34 more newly vendored on 2026-12-22 and 32 on 2026-12-23 from `bef59e3`                                                                                                                                                                          |
| Watermelon UI     | `78338a9` (2026-11-23)       | none (all match); file-explorer + `lib/hugeicons` newly vendored on 2026-12-23 (identical at `f798896`)                                                                                                                                                         |
| Aceternity UI     | registry `ui.aceternity.com` | none changed (all match, modulo trailing newline); the other 108 free components newly vendored                                                                                                                                                                 |
| Cult UI           | `d71b142` (2026-10-28)       | bg-animate-button, gradient-heading, texture-button; 57 more newly vendored on 2026-12-05; 26 more on 2026-12-09; 5 more on 2026-12-10                                                                                                                          |
| Fancy             | `adde0de` (2026-11-22)       | none changed; 42 components + 5 hooks + 2 utils newly vendored                                                                                                                                                                                                  |

Vengeance UI components: candy-button, flip-text and glow-border-card, plus 13
vendored on 2026-12-22 that need no new dependency: animated-rays, border-beam,
copy-button, cylinder-carousel, elastic-stack, faq-accordion, footer,
image-reveal-list, interactive-hover-button, kinetic-text-loader, logo-slider,
perspective-grid and pop-button; then 10 more: ascii-glitch-ripple, aurora-hero,
corner-button, generate-button, morph-text, pixelated-image-trail,
radial-glow-button, stacked-logos, twisting-ribbon and typing-keyboard.
Then 11 more: books-showcase, interactive-keyboard, light-lines,
line-hover-link, liquid-button, liquid-metal, liquid-ocean, liquid-text,
model-viewer, solar-system and tap-reveal.
Then, with the #570 packages (2026-12-23), 8 more: github-button (with the
liquid-gradient `Liquid` fill it imports), pricing-section, share-sheet,
smooth-scroll, staggerText, stats-counter and testinomial-card2.
Then 24 more (2026-12-23), on packages already present, with the
`hooks/use-outside-click` hook that expandable-bento-grid imports (through the
`@/hooks/` alias): agent-bento-grid, animated-button, animated-number,
creepy-button, cursor-card, cyber-glitch-text, diagonal-carousel,
expandable-bento-grid, flip-fade-text, folder-preview, gooey-search,
image-collage, image-trail, interactive-book, masked-avatars,
morphing-disclosure, perspective-carousel, pricing-tiers, research-bento-grid,
scroll-dissolve-reveal, shared-tooltip-avatars, social-flip-button,
spotlight-navbar and testimonials-card.
`animated-tooltip` and `fluid-morph-bg` are left out (operator decision,
2026-12-23): one is "inspired by Codrops' Tooltip Animations" with the same
shapes and names, the other carries Codrops morph path data, and Codrops'
licence is not MIT, Apache or CC BY.
`search-modal` is not vendored either: its header says it is ported from a
CodeGrid search modal.
`highlight-grid` is not vendored: its header says it is ported 1:1 from a
CodeGrid experiment, and CodeGrid ports are excluded.

Known upstream quirks in Vengeance UI, left as is: `github-button` links to
`Ashutoshx11/VengeanceUI`, not the repository it ships in, and labels its
button "Get Started". `liquid-gradient` gives every layer's gradient the same
SVG id. `smooth-scroll` destroys Lenis on unmount but never cancels its
requestAnimationFrame loop. `kinetic-text-loader`'s
inline stylesheet `@import`s Roboto from Google Fonts at render time.
`border-beam` ships a styled-jsx `<style jsx>` block (rendered as a plain
stylesheet, with a console warning). `animated-rays` (`animate-aurora-bg`),
`footer` (lighting layers, `font-serif-elegant`, `wordmark-gradient`) and
`logo-slider` (`.logo-slider*` marquee and blur) depend on classes from
Vengeance's own global stylesheet, which is not vendored, so they render still;
so does `stacked-logos` (`.stacked-logos*`). `morph-text` also `@import`s a
Google Font (Space Grotesk). `typing-keyboard` appends each typed character to
its screen with `innerHTML`, so `autoTypeText` must be trusted text, and its
default `typingSpeed` array is a new reference on every render, which restarts
the typing loop. `ascii-glitch-ripple` writes its text in an effect keyed on
`children`, so changing `as` after mount leaves the new element empty.
`pixelated-image-trail`'s default images point at Vengeance's own
`/trail-images/`. `aurora-hero` declares a `showSwitch` prop it never reads,
so passing it reaches the DOM. `model-viewer` loads `/models/sample.glb` by default, an
asset that ships with the Vengeance site, not with the component (its story
loads the CC0 Khronos Avocado sample). `solar-system`'s inline stylesheet sets
`--radius-*` on `:root`, so every instance on a page shares them, and its
default planets draw third-party logos (kept under #230). `liquid-ocean` calls
`RectAreaLightUniformsLib.init()` at import time. `tap-reveal` keeps the hidden
content in the DOM, so it must not hold secrets, as upstream notes.
`spotlight-navbar` ships a styled-jsx `<style jsx>` block, as `border-beam`
does, and uses Vengeance global classes (`spotlight-nav*`, `glass-border`).
`morphing-disclosure` (export `MoriphingDisclosure`) toggles on a clickable
`div` with no button role or keyboard handling, and has no "use client".
`interactive-book`'s close button has no accessible name. `image-trail` and
`masked-avatars` default to remote Unsplash and pravatar images.
`social-flip-button`'s default icons are Font Awesome brands (CC BY 4.0).
`folder-preview`'s default avatars point at `/folder-preview/user*.svg`, which
upstream does not ship. `pricing-tiers`' default tiers reproduce another
product's pricing copy, so its stories pass their own.
`research-bento-grid`'s brand marks are Simple Icons through react-icons (CC0
1.0); the marks are their owners' trademarks (kept under #230).

Known upstream quirk, left as is: Aceternity `canvas-text` builds its default
`colors` array on every render, so its colour effect re-runs forever unless the
caller passes a stable array. Its stories and tests always pass one.

Known upstream quirks in Cult UI, left as is: `lightboard`'s `font="7segment"`
throws on render, because that font has no letter `A` and the layout measures
glyph height from it. `distorted-glass` and `halo-toast` ship Next's styled-jsx
`<style jsx>` blocks, which plain React renders as ordinary stylesheets (with a
console warning). `morph-surface`'s `renderTrigger` gets an `onClick` that
toggles, while the surface also opens on any click inside it, so a custom
trigger must stop propagation or the two toggles cancel out. `expandable` and
`expandable-card` are byte-identical upstream; both are vendored and share one
test spec (`tests/expandable-spec.tsx`).

Third-party trademarks in Cult UI, vendored unmodified (operator decision,
2026-12-09): several components draw other companies' names and logos as
illustration. `logo-carousel` (Apple, Claude, Next.js, OpenAI, Stripe, Supabase,
Vercel), `agent-suggest-card-stack`, `tabs-illustration-vercel`,
`marketing-hero-analytics` (Vercel; Google, X, Y Combinator, Splitbee, Linear,
GitHub), `illustration-fluid-rendering` (Vercel, Shopify, BigCommerce,
Contentful), `apple-iphone-17-pro` (Apple's iPhone, Spotify), `circuit-board`
(React, Turbopack, SWC, Rust), `halo-dropzone` (Microsoft Word, Excel and
PowerPoint, PDF, HTML5, CSS and JSON Schema file marks), `merging-bubbles` (Vercel,
Next.js), and `gateway-endpoint-illustration` / `gateway-route-illustration`
(Vercel, OpenAI, Anthropic, xAI, Gemini). Those marks belong to their owners; the
MIT licence covers Cult UI's code, not the marks, and nothing here implies
endorsement. Swap them out before shipping a product that shows them.

The five shader heroes (`hero-color-panel`, `hero-dithering`, `hero-heatmap`,
`hero-liquid-metal`, `hero-static-radial-gradient`) were vendored on 2026-12-10,
once `@paper-design/shaders-react` was installed (operator, 2026-12-09). All five
are one upstream template, so their tests share one spec (`tests/hero-shader-spec.tsx`)
with the WebGL shaders mocked (`tests/paper-shaders-mock.tsx`). Each also exports
its own `AISDKIcon` and `NextjsIcon`, which is why they are imported per file.

Cult UI components still held back: `feature-sticky-section` imports `next/image`
(Next-only, excluded) and `@radix-ui/react-use-controllable-state`.

Upstream targets, which the vendor build depends on: Magic UI pins `cobe ^0.6.4`
and React 19; Motion Primitives still targets `motion ^11` and React 18; Cult UI
pins `@paper-design/shaders-react ^0.0.72`, which for a 0.0.x version means
0.0.72 exactly, while this repo installs 0.0.84 (the vendor typecheck reports any
prop drift).

## Cross-imports

Vendored files keep their upstream import specifiers (`@/components/ui/button`,
`@/registry/new-york/ui/dialog`, `@/hooks/use-mobile`, …). They resolve through
one map, `scripts/vendor-aliases.mjs`, which lists each specifier prefix with
the vendor folders that satisfy it, in priority order. Vitest and Storybook
build their exact aliases from it, and `tsconfig.json` `paths` mirrors the same
prefixes as ordered fallbacks. When vendoring a file that imports a new prefix,
add the prefix there and to `tsconfig.json` in the same commit.

Dependencies pinned to the major version an upstream copy targets, not npm's
latest: `cobe ^0.6` (Magic UI globe), `react-resizable-panels ^2` (shadcn
new-york resizable uses the v2 `PanelGroup` API).
