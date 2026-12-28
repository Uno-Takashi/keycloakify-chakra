# Research

## What exists (2026-12-28)

| Library    | npm downloads / month | Reusable Keycloakify theme                                                   |
| ---------- | --------------------- | ---------------------------------------------------------------------------- |
| MUI        | 62.8 M                | a starter on the official list, last changed 2026-07, not packaged           |
| Bootstrap  | 34.2 M                | none                                                                         |
| Ant Design | 23.8 M                | none                                                                         |
| Mantine    | 18.2 M                | none                                                                         |
| Chakra UI  | 9.7 M                 | none current (one for Chakra 1 and Keycloakify 2)                            |
| daisyUI    | 6.7 M                 | none                                                                         |
| shadcn/ui  | —                     | `@oussemasahbeni/keycloakify-login-shadcn`, maintained, on the official list |
| Basecoat   | 0.4 M                 | none                                                                         |

Sources: the "Starter Themes" page of the Keycloakify documentation, GitHub repository and code search, the npm
registry.

## Decisions

- **Classic Keycloakify 11 project, not an extension package.** `npx keycloakify init` can install a theme from
  npm, but that route is built on `@keycloakify/login-ui`, whose README says not to use it yet. A project that
  ejects every page works with the stable API and can be cloned and changed, which is how Keycloakify themes are
  shared today. Reconsider when `login-ui` is announced.
- **A UI contract between pages and library.** 38 pages times six libraries would be 228 pages to keep correct.
  With the contract there are 38 pages and six small adapters (26 components each), and a fix to a page is the same
  file in every theme.
- **Chakra UI 3, not 2.** Version 3 (on Ark UI and Emotion) is the current one; its API shares little with
  version 2. A system made with `createSystem` carries the settings: a colour palette built from the primary
  colour, and the radius tokens `l1` to `l3`.
- **No form library.** Keycloak expects the browser to post a plain HTML form. Chakra UI's `Input`, `Textarea`,
  `Checkbox` and `RadioGroup` render real form controls and post by themselves.
- **`NativeSelect`, not `Select`.** Chakra UI's `Select` is a list box that posts through a hidden `<select>`;
  `NativeSelect` is the `<select>` itself, posts without help, works without JavaScript state and opens the
  system's picker on a phone. A select of several values is the browser's list.
- **One `RadioGroup` per radio.** Chakra UI has no radio outside a group, and the contract's radios are held
  together by their `name` only. Each radio is a group of one whose element does not say `radiogroup`; the
  adapter keeps the state and listens for changes of the other radios of the name.
- **Own password field.** Chakra UI has no password field among its components (its documentation offers a
  snippet to copy); the adapter composes `InputGroup`, `Input` and an `IconButton` the Tab key stops at.
- **The colour scheme is a class on `<html>`.** Chakra UI's styles for the dark scheme apply below `.dark`. Its
  documentation sets the class with `next-themes`; here `ThemeRoot` sets it from the scheme the theme already
  knows, so that package is not needed. As in that setup, the colours change at once, without the transitions
  of the components: axe, and a reader, would otherwise meet half-changed colours.
- **The reset's `[hidden]` rule without `!important`.** Chakra UI's reset hides `[hidden]` with `!important`;
  Keycloak's passkey script shows a hidden form through `style.display`, which would lose. The rule is replaced
  by the same one without `!important`.
- **Colours chosen for contrast.** Error, success and warning texts use the `fg` token of the red, green and
  orange palettes instead of `fg.error`, `fg.success` and `fg.warning` (3.8:1, 3.3:1 and 3.6:1 on white), and
  the grey focus ring is one step darker in the light scheme. See `docs/limits.md`.
- **Brand marks from Simple Icons** (CC0) instead of the Font Awesome classes Keycloak sends, which need the
  default theme's stylesheets. Microsoft and LinkedIn are not in that collection and show their name only.
- **Settings as server environment variables**, the mechanism Keycloakify documents; the names are the same in
  every theme of the family (`LOGIN_THEME_*`).
- **Keycloakify's own stories as test data.** They cover 38 pages in many states and are maintained upstream.
- **Positive `tabIndex` values of the default theme are dropped**: the order of the page is the tab order.

## Open

- Chakra UI writes its styles with Emotion while the page runs. Whether a build step that writes them to a
  stylesheet (Panda CSS, which Chakra UI's authors recommend for that) is worth it for the first paint.
- A Content Security Policy that forbids inline styles would need a nonce passed to Emotion; Keycloak's default
  policy does not restrict styles.
