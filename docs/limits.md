# Limits

What the theme does not do, and what was decided on purpose.

## Colour contrast

With Chakra UI's own grey palette axe reports no contrast violation in the light or in the dark scheme; the
end-to-end tests check the login page, the login page with an error and the registration page in both. Four
colours are not the ones Chakra UI would use by itself, because those have too little contrast:

- Error, success and warning texts use the `fg` token of the red, green and orange palettes (8.4:1, 6.8:1 and
  7.9:1 on white), the colours Chakra UI writes its alerts in. Its `fg.error`, `fg.success` and `fg.warning` have
  3.8:1, 3.3:1 and 3.6:1 on white; WCAG 2 level AA asks for 4.5:1.
- The focus ring of the grey palette is `gray.500` in the light scheme (4.8:1 on white) instead of `gray.400`
  (2.6:1).

axe was also run by hand over all 138 stories of the Storybook, in both schemes (2026-12-28). It found two
things, neither in a Chakra UI component: the page that shows the user's name where the title would be has no
level-one heading, and the text inside Google's reCAPTCHA frame has too little contrast.

Kept as Chakra UI draws them:

- The border of fields, checkboxes and outlined buttons has 1.3:1 against the card in both schemes. WCAG 2 asks
  for 3:1 where the border alone shows that there is a control; axe does not check this. The fields have labels
  above them and a visible focus ring.

## A primary colour of your own

`LOGIN_THEME_PRIMARY_COLOR` is used as it is for the main button, in both schemes, and for links in the light
scheme when it has 4.5:1 against white. With `#2563eb` (Chakra UI's `blue.600`, 5.2:1 with white) axe reports no
violation in the light scheme; this is tested.

- A colour that cannot be read on white is replaced by a darker shade of it for links and for the text of
  outlined buttons; the main button keeps the colour and gets black text.
- In the dark scheme links get a lighter shade of a colour that cannot be read on the dark card. The main button
  keeps the colour: a very dark one hardly stands out from the dark card. Choose a colour of medium lightness,
  or set `LOGIN_THEME_COLOR_SCHEME=light`.
- The language menu and the scheme switch stay grey: they stand on the page's background, not on the card.

## How Chakra UI is used

- Chakra UI writes its styles into the page with Emotion while the page runs. A Content Security Policy that
  forbids inline styles blocks them; Keycloak's default policy does not.
- A select is the browser's own (`NativeSelect`); one of several values is the browser's list, where several
  rows are chosen with Ctrl or Shift on a desktop.
- Each radio button is a Chakra UI radio group of its own, because the pages hold radios together by their
  `name`, as HTML does. The arrow keys move between them as in HTML.
- In the language menu, the id `language-N` is on the link inside the menu entry, not on the entry.
- Chakra UI's reset would hide every element with the `hidden` attribute for good (`!important`). The theme
  replaces that rule with one a script can override, which Keycloak's passkey script needs.

## Not included

- The account console, the admin console and e-mails. They keep Keycloak's own look.
- Marks of identity providers that are not in Simple Icons (Microsoft, LinkedIn) or that the theme does not know:
  the button shows the provider's name only.
- Custom pages added by Keycloak extensions. See "Styling a custom page" in Keycloakify's documentation.

## Differences from Keycloakify's default pages

- Positive `tabindex` values are gone: the tab order is the order on the page.
- The consent page shows the links to the client's terms and privacy policy, as Keycloak's own template does
  (Keycloakify's page prints the policy's address as text instead).
- The screen-reader text "Warning alert:" on the recovery codes page, an English text that is not one of
  Keycloak's messages, is not shown; the alert is announced by its role.
- Element ids that only held PatternFly's layout together are gone: `kc-header`, `kc-content-wrapper`,
  `kc-form-wrapper`, `kc-locale-wrapper`, `kc-locale-dropdown`, `language-switch1`, `kc-registration-container`
  and `kc-form-options` on pages where it was empty.

## Not tried

A real phone, real Safari (WebKit is tested through Playwright), a screen reader, Windows contrast themes,
Keycloak versions other than the ones in [compatibility.md](compatibility.md), reCAPTCHA with a real key, a real
passkey, printing the recovery codes.
