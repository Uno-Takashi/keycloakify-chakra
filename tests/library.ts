/**
 * What the tests need to know about the component library of this theme.
 * Every other test file is the same in all themes of the family.
 */
export const library = {
    name: "Chakra UI",

    /** The name of the theme in Keycloak, as in `vite.config.ts`. */
    themeName: "chakra",

    /**
     * Where the first Keycloak of the end-to-end tests listens (the second one on the next
     * port). Each theme of the family has its own, so that their tests can run side by side.
     */
    e2ePort: 18110,

    /** Packages only `src/login/ui/` may import. */
    packages: /^(@chakra-ui\/|@emotion\/|lucide-react)/,

    /**
     * Whether the library's own colours have the contrast WCAG AA asks for (4.5:1).
     * Chakra UI's grey palette does in both schemes, so axe checks the contrast of every
     * page it looks at. docs/limits.md names the colours the kit chose for that.
     */
    paletteHasEnoughContrast: { light: true, dark: true },

    /** A primary colour with enough contrast in the light scheme: Chakra UI's `blue.600`. */
    configuredPrimaryColor: "#2563eb"
} as const;
