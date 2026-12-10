// SPDX-License-Identifier: AGPL-3.0-or-later
// Side-effect stylesheet imports in vendored components (cult-ui halo-toast's
// 'sonner/dist/styles.css'). The bundler handles them; tsc only needs to know
// the module exists. For the vendor build only (tsconfig.vendor.json).
declare module '*.css';
