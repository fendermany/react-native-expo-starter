# React Native · Expo · TypeScript Starter

A clean, production-ready starting point for React Native apps built with Expo and
TypeScript. It ships with the things every real app needs on day one — typed navigation,
theming, an API layer, tests, and CI — so you can start building features instead of
wiring boilerplate.

![CI](https://github.com/fendermany/react-native-expo-starter/actions/workflows/ci.yml/badge.svg)
![Expo SDK 52](https://img.shields.io/badge/Expo-SDK%2052-000020?logo=expo&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178C6?logo=typescript&logoColor=white)
![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)

## Features

- ⚡️ **Expo SDK 52 + React Native 0.76** with the new architecture enabled.
- 🔒 **TypeScript in strict mode** across the whole app.
- 🧭 **Typed navigation** — bottom tabs + a native stack, with fully typed routes and params.
- 🎨 **Theming** — light/dark palettes driven by the system scheme with a manual toggle,
  wired into both React Navigation and the shared components.
- 🧱 **Reusable UI primitives** — `Button`, `Card`, and a `ScreenContainer` with safe areas.
- 🌐 **API layer** — a small typed `fetch` wrapper with explicit error handling.
- 🪝 **Hooks & utils** — e.g. `useDebounce`, plus pure helpers with unit tests.
- ✅ **Testing** — Jest + React Native Testing Library, with example component and unit tests.
- 🤖 **CI** — a GitHub Actions workflow running lint, type-check, and tests on every push and PR.

## Tech stack

`Expo` · `React Native` · `TypeScript` · `React Navigation` · `Jest` ·
`React Native Testing Library` · `ESLint` · `Prettier` · `GitHub Actions`

## Project structure

```
.
├── App.tsx                    # App entry: providers + navigation container
├── src/
│   ├── api/                   # Typed fetch wrapper + example endpoints
│   │   ├── client.ts
│   │   └── posts.ts
│   ├── components/            # Reusable UI primitives
│   │   ├── Button.tsx
│   │   ├── Card.tsx
│   │   └── ScreenContainer.tsx
│   ├── hooks/                 # Reusable hooks
│   │   └── useDebounce.ts
│   ├── navigation/            # Navigators + route param types
│   │   ├── RootNavigator.tsx
│   │   └── types.ts
│   ├── screens/               # Screen components
│   │   ├── HomeScreen.tsx
│   │   ├── DetailsScreen.tsx
│   │   └── SettingsScreen.tsx
│   ├── theme/                 # Design tokens + theme provider
│   │   ├── index.ts
│   │   └── ThemeProvider.tsx
│   └── utils/                 # Pure helpers
│       └── format.ts
└── __tests__/                 # Jest tests
    ├── Button.test.tsx
    └── format.test.ts
```

## Getting started

**Prerequisites:** [Node.js](https://nodejs.org/) 20+ and the
[Expo Go](https://expo.dev/go) app on your device (or an iOS/Android simulator).

```bash
# 1. Use this template (or clone it)
git clone https://github.com/fendermany/react-native-expo-starter.git
cd react-native-expo-starter

# 2. Install dependencies
npm install

# 3. Start the dev server
npm start
```

Then scan the QR code with Expo Go, or press `i` / `a` to open the iOS / Android simulator.

## Scripts

| Script              | What it does                                  |
| ------------------- | --------------------------------------------- |
| `npm start`         | Start the Expo dev server                     |
| `npm run ios`       | Open the app in the iOS simulator             |
| `npm run android`   | Open the app in the Android emulator          |
| `npm run web`       | Run the app in the browser                    |
| `npm test`          | Run the test suite                            |
| `npm run test:watch`| Run tests in watch mode                       |
| `npm run lint`      | Lint with ESLint                              |
| `npm run typecheck` | Type-check with `tsc --noEmit`                |

## Testing

Tests use [Jest](https://jestjs.io/) with the `jest-expo` preset and
[React Native Testing Library](https://callstack.github.io/react-native-testing-library/).

```bash
npm test
```

Example tests live in [`__tests__/`](./__tests__): a component test for `Button` and a
unit test for the `format` helpers.

## Adding a screen

1. Create the screen in `src/screens/`.
2. Add its route (and any params) to the relevant param list in
   [`src/navigation/types.ts`](./src/navigation/types.ts).
3. Register it in [`src/navigation/RootNavigator.tsx`](./src/navigation/RootNavigator.tsx).

Because routes are typed, `navigation.navigate(...)` and `route.params` are checked at
compile time — no more guessing param shapes.

## License

[MIT](./LICENSE) © Dmitry Timofeev

---

Built by **Dmitry Timofeev** — full-stack & React Native engineer.
[LinkedIn](https://www.linkedin.com/in/rmltsn/) · [GitHub](https://github.com/fendermany)
