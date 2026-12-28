import { ChakraProvider, LocaleProvider } from "@chakra-ui/react";
import { useLayoutEffect } from "react";
import type { ThemeRootProps } from "../../src/login/ui-contract";
import { getThemeSystem } from "./theme";

/**
 * Chakra UI's components fade from one colour to another. When the whole page changes its
 * scheme that would be a moment of half-changed colours, some of them hard to read, so the
 * change is made at once (as Chakra UI's own setup with `next-themes` does).
 */
function withoutTransitions(change: () => void) {
    const style = document.createElement("style");

    style.textContent = "*, *::before, *::after { transition: none !important; }";
    document.head.append(style);

    change();

    // Asking for a computed style makes the browser apply the change now, while the
    // transitions are still switched off.
    window.getComputedStyle(document.documentElement).getPropertyValue("color");
    window.setTimeout(() => style.remove(), 0);
}

export function ThemeRoot(props: ThemeRootProps) {
    const { settings, scheme, direction, children } = props;

    const system = getThemeSystem(settings);

    // Chakra UI's styles for the dark scheme apply below an element with the class `dark`,
    // and its styles for right-to-left below `dir="rtl"`. Menus are drawn at the end of
    // `<body>`, so both belong on `<html>`.
    useLayoutEffect(() => {
        const root = document.documentElement;

        withoutTransitions(() => {
            root.classList.remove("light", "dark");
            root.classList.add(scheme);
        });

        return () => root.classList.remove(scheme);
    }, [scheme]);

    useLayoutEffect(() => {
        document.documentElement.dir = direction;
    }, [direction]);

    return (
        <ChakraProvider value={system}>
            {/* Chakra UI's components take the direction from a locale; the contract only
                knows the direction, so a locale written that way stands in for it. No
                component of this kit formats numbers or dates. */}
            <LocaleProvider locale={direction === "rtl" ? "ar" : "en"}>{children}</LocaleProvider>
        </ChakraProvider>
    );
}
