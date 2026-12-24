# React + TypeScript + Vite

## Runtime requirement

Use Node.js 22.18+, 24, or 26+ for this frontend (Vite/Vitest toolchain).
CI and Docker builds use Node.js 26 and npm 12.2.3.

Workbox uses a scoped glob 15 override to avoid the deprecated glob 11 release.
The Workbox asset-discovery test checks compatibility with this override.

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react/README.md) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

The flat configuration is in `eslint.config.js`. To enable type-aware lint
rules, configure TypeScript project settings and use the type-checked
configuration from `@typescript-eslint/eslint-plugin`.
