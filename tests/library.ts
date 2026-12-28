/**
 * What the tests need to know about the component library of this theme.
 * Every other test file is the same in all themes of the family.
 */
import { kit } from "../kits/kit.ts";

/** One entry for each folder in `kits/`. */
const kits = {
    chakra3: {
        name: "Chakra UI",

        /** Packages only the kit may import. */
        packages: /^(@chakra-ui\/|@emotion\/|lucide-react)/,

        /**
         * Whether the library's own colours have the contrast WCAG AA asks for (4.5:1).
         * Chakra UI's grey palette does in both schemes, so axe checks the contrast of every
         * page it looks at. docs/limits.md names the colours the kit chose for that.
         */
        paletteHasEnoughContrast: { light: true, dark: true },

        /** A primary colour with enough contrast in the light scheme: Chakra UI's `blue.600`. */
        configuredPrimaryColor: "#2563eb"
    }
} as const;

function factsOf(name: string): (typeof kits)[keyof typeof kits] {
    if (!(name in kits)) {
        throw new Error(`tests/library.ts does not describe the kit "${name}".`);
    }

    return kits[name as keyof typeof kits];
}

export const library = {
    /** The name of the theme in Keycloak, as in `vite.config.ts`. */
    themeName: "chakra",

    /**
     * Where the first Keycloak of the end-to-end tests listens (the second one on the next
     * port). Each theme of the family has its own, so that their tests can run side by side.
     */
    e2ePort: 18110,

    ...factsOf(kit)
} as const;
