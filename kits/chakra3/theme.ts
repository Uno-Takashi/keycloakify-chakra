/**
 * The administrator's settings as a Chakra UI system: a colour palette made from the primary
 * colour, and the corner radii.
 */
import { createSystem, defaultConfig, defaultSystem, defineConfig } from "@chakra-ui/react";
import type { SystemContext } from "@chakra-ui/react";
import type { ThemeSettings } from "../../src/login/ui-contract";

type Rgb = readonly [red: number, green: number, blue: number];

/** `#rgb` or `#rrggbb`, which is all `settings.ts` lets through. */
function parseHex(color: string): Rgb {
    const digits = color.slice(1);
    const long = digits.length === 3 ? [...digits].map(digit => digit + digit).join("") : digits;

    return [0, 2, 4].map(start => Number.parseInt(long.slice(start, start + 2), 16)) as unknown as Rgb;
}

function toHex(color: Rgb): string {
    return `#${color.map(channel => Math.round(channel).toString(16).padStart(2, "0")).join("")}`;
}

/** `share` of `other` mixed into `color`. */
function mix(color: Rgb, other: Rgb, share: number): Rgb {
    return [0, 1, 2].map(
        index => (color[index] ?? 0) * (1 - share) + (other[index] ?? 0) * share
    ) as unknown as Rgb;
}

/** Relative luminance and contrast ratio as WCAG 2 defines them. */
function luminance(color: Rgb): number {
    const [red, green, blue] = color.map(channel => {
        const value = channel / 255;

        return value <= 0.040_45 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
    }) as unknown as Rgb;

    return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
}

function contrast(a: Rgb, b: Rgb): number {
    const [lighter, darker] = [luminance(a), luminance(b)].toSorted((x, y) => y - x) as [number, number];

    return (lighter + 0.05) / (darker + 0.05);
}

/** What WCAG AA asks of text. */
const enoughContrast = 4.5;

/** The colour itself where text in it can be read on `surface`, or else its nearest shade towards `end`. */
function readableOn(surface: Rgb, color: Rgb, end: Rgb): Rgb {
    for (let share = 0; share < 1; share += 0.05) {
        const shade = mix(color, end, share);

        if (contrast(shade, surface) >= enoughContrast) {
            return shade;
        }
    }

    return end;
}

const white: Rgb = [255, 255, 255];
const black: Rgb = [0, 0, 0];

/**
 * The tokens Chakra UI expects of a colour palette, see "Customization › Colors" in its
 * documentation. Like its own palettes, `solid` is the same colour in both schemes and the
 * colour of text and links (`fg`) is lighter in the dark one.
 *
 * `solid` is exactly the administrator's colour; so is `fg` in the light scheme when the
 * colour can be read on white. Otherwise a darker shade of it takes its place.
 */
function paletteOf(primaryColor: string) {
    const color = parseHex(primaryColor);
    // The lightest surface of the dark scheme that carries text (`bg.muted`).
    const darkSurface = parseHex(defaultSystem.token("colors.gray.900", "#18181b"));

    const lightFg = toHex(readableOn(white, color, black));
    const darkFg = toHex(readableOn(darkSurface, color, white));

    const shades = (light: number, dark: number) => ({
        value: { _light: toHex(mix(color, white, light)), _dark: toHex(mix(color, black, dark)) }
    });

    return {
        solid: { value: primaryColor },
        contrast: { value: contrast(color, white) >= enoughContrast ? "white" : "black" },
        fg: { value: { _light: lightFg, _dark: darkFg } },
        subtle: shades(0.92, 0.75),
        muted: shades(0.84, 0.65),
        emphasized: shades(0.7, 0.5),
        border: shades(0.6, 0.4),
        focusRing: { value: { _light: lightFg, _dark: darkFg } }
    };
}

/**
 * Chakra UI has three radii: `l1` for small parts such as a checkbox, `l2` for buttons and
 * fields, `l3` for cards. The setting is the radius of buttons and fields; the others keep
 * the proportion Chakra UI gives them, and a checkbox stays a square.
 */
function radiiOf(radius: number) {
    return {
        l1: { value: `${Math.min(radius / 2, 4)}px` },
        l2: { value: `${radius}px` },
        l3: { value: `${radius * 1.5}px` }
    };
}

const paletteName = "brand";

const hiddenSelector = "[hidden]:where(:not([hidden='until-found']))";

/**
 * Chakra UI's reset hides `[hidden]` with `!important`. Keycloak's passkey script shows a
 * hidden form with `element.style.display = "block"`, which could never win against that.
 * The rule is taken out of the reset and comes back without `!important` (see `globalCss`).
 */
function withoutImportantHiddenRule(system: SystemContext): SystemContext {
    const dropRule = (styles: Record<string, unknown>): Record<string, unknown> =>
        Object.fromEntries(
            Object.entries(styles)
                .filter(([selector]) => selector !== hiddenSelector)
                .map(([selector, value]) => [
                    selector,
                    selector.startsWith("@layer") && typeof value === "object" && value !== null
                        ? dropRule(value as Record<string, unknown>)
                        : value
                ])
        );

    return {
        ...system,
        _global: [dropRule(system.getPreflightCss()), system.getGlobalCss(), system.getTokenCss()]
    };
}

function createThemeSystem(settings: Pick<ThemeSettings, "primaryColor" | "radius">): SystemContext {
    const { primaryColor, radius } = settings;

    const config = defineConfig({
        globalCss: {
            // Every component takes its colours from the palette of the page.
            ...(primaryColor !== undefined && { html: { colorPalette: paletteName } }),
            [hiddenSelector]: { display: "none" },
            // Links in texts that come from Keycloak as HTML (messages, terms) are plain
            // `<a>` elements: they look like the theme's own links.
            "a:where(:not([class]))": {
                color: "colorPalette.fg",
                textDecoration: "underline",
                textUnderlineOffset: "3px",
                textDecorationColor: "currentColor",
                borderRadius: "l1",
                focusVisibleRing: "outside"
            }
        },
        theme: {
            semanticTokens: {
                colors: {
                    // Chakra UI's grey focus ring (`gray.400`) has 2.6:1 against white, less
                    // than the 3:1 a keyboard user needs to find it: one step darker.
                    gray: {
                        focusRing: { value: { _light: "{colors.gray.500}", _dark: "{colors.gray.400}" } }
                    },
                    ...(primaryColor !== undefined && { [paletteName]: paletteOf(primaryColor) })
                },
                ...(radius !== undefined && { radii: radiiOf(radius) })
            }
        }
    });

    return withoutImportantHiddenRule(createSystem(defaultConfig, config));
}

const systems = new Map<string, SystemContext>();

/** One system per combination of settings: building one takes a moment. */
export function getThemeSystem(settings: Pick<ThemeSettings, "primaryColor" | "radius">): SystemContext {
    const key = `${settings.primaryColor ?? ""}|${settings.radius ?? ""}`;
    const known = systems.get(key);

    if (known !== undefined) {
        return known;
    }

    const system = createThemeSystem(settings);

    systems.set(key, system);

    return system;
}
