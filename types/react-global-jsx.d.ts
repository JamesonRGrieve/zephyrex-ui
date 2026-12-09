// SPDX-License-Identifier: AGPL-3.0-or-later
// React 19's types dropped the global `JSX` namespace that vendored Motion
// Primitives (written for React 18) still names in `keyof JSX.IntrinsicElements`.
// Re-expose React's own namespace globally for the vendor build only
// (tsconfig.vendor.json); the vendored files stay untouched.
import type { JSX as ReactJSX } from 'react';

declare global {
  namespace JSX {
    type Element = ReactJSX.Element;
    type ElementClass = ReactJSX.ElementClass;
    type IntrinsicElements = ReactJSX.IntrinsicElements;
    type IntrinsicAttributes = ReactJSX.IntrinsicAttributes;
  }
}
