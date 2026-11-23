import '@testing-library/jest-dom/vitest';
import { MotionGlobalConfig } from 'motion/react';

// Run Motion deterministically under happy-dom: skip the WAAPI-accelerated
// animator, whose cancel() on unmount rejects with an uncaught AbortError in this
// DOM implementation. Components jump to their final state, which is exactly what
// the behavior tests assert.
MotionGlobalConfig.skipAnimations = true;

// Under Vitest's happy-dom environment the global EventTarget is Node's, while
// DOM nodes inherit from happy-dom's own EventTarget, so `node instanceof
// EventTarget` is false. Motion's resolveElements relies on that check, which
// leaves useInView/whileInView observing nothing. Make the global accept
// happy-dom nodes too, as a browser would (nothing is replaced).
const HappyDomEventTarget = Object.getPrototypeOf(Node.prototype).constructor as typeof EventTarget;
if (HappyDomEventTarget !== EventTarget) {
  const isNodeEventTarget = Function.prototype[Symbol.hasInstance].bind(EventTarget);
  Object.defineProperty(EventTarget, Symbol.hasInstance, {
    value: (value: unknown): boolean => isNodeEventTarget(value) || value instanceof HappyDomEventTarget,
  });
}
