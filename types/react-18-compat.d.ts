// SPDX-License-Identifier: AGPL-3.0-or-later
// React 18 typings that vendored components still rely on and React 19's types
// removed. For the vendor build only (tsconfig.vendor.json); the vendored files
// stay untouched.
import 'react';

declare module 'react' {
  // React 19 requires an initial value; React 18 allowed `useRef<T>()`, giving
  // a ref whose current starts undefined.
  function useRef<T = undefined>(): MutableRefObject<T | undefined>;

  // styled-jsx's `<style jsx>` / `<style jsx global>` attributes. Next adds
  // these through styled-jsx's own types; the vendor pass doesn't load them.
  interface StyleHTMLAttributes<T> {
    jsx?: boolean;
    global?: boolean;
  }
}
