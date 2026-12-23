// SPDX-License-Identifier: AGPL-3.0-or-later
// React 18 (and older Motion) typings that vendored components still rely on and
// the current types removed. For the vendor pass only (tsconfig.vendor*.json); the
// vendored files stay untouched. Overloads added here are tried before the
// library's own.
import 'react';
import 'framer-motion';

/** Props of an element whose component isn't known, as React 18 let code read and spread them. */
type UnknownElementProps = { readonly [prop: string]: unknown };

declare module 'react' {
  // React 19 requires an initial value; React 18 allowed `useRef<T>()`, giving
  // a ref whose current starts undefined.
  function useRef<T = undefined>(): MutableRefObject<T | undefined>;

  // React 18: `useRef(null)` with no type argument gave a ref assignable to any
  // element ref (Aceternity animated-modal).
  function useRef(initialValue: null): RefObject<never>;

  // React 18: `useRef<T>(null)` gave RefObject<T>, which React 18 typed with
  // `current: T | null`, so it fit a `RefObject<T>` parameter (Aceternity,
  // Motion Primitives' useClickOutside callers).
  function useRef<T>(initialValue: T | null): RefObject<T>;

  // React 18 typed an element's props as `any`, so a checked child's props
  // could be read and spread (Motion Primitives accordion)...
  function isValidElement(object: {} | null | undefined): object is ReactElement<UnknownElementProps>;

  // ...and cloneElement took any props object (Motion Primitives dock).
  function cloneElement(
    element: ReactElement,
    props?: Attributes & UnknownElementProps,
    ...children: ReactNode[]
  ): ReactElement;

  // styled-jsx's `<style jsx>` / `<style jsx global>` attributes. Next adds
  // these through styled-jsx's own types; the vendor pass doesn't load them.
  interface StyleHTMLAttributes<T> {
    jsx?: boolean;
    global?: boolean;
  }
}

declare module 'framer-motion' {
  // Removed from useScroll's options in later Motion releases; Motion
  // Primitives' scroll-progress still passes it.
  interface UseScrollOptions {
    layoutEffect?: boolean;
  }
}
