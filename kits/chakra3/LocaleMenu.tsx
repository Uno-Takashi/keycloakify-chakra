import { Button as ChakraButton, chakra, Menu, Portal } from "@chakra-ui/react";
import type { MouseEvent } from "react";
import type { LocaleMenuProps } from "../../src/login/ui-contract";
import { Icon } from "./Icon";

/**
 * Chakra UI activates the entry itself when it is chosen with the keyboard, not the link
 * inside it: the click is passed on to the link.
 */
function followLink(event: MouseEvent<HTMLElement>) {
    const link = event.currentTarget.querySelector("a");

    if (link !== null && !(event.target instanceof Node && link.contains(event.target))) {
        link.click();
    }
}

export function LocaleMenu(props: LocaleMenuProps) {
    const { label, current, languages } = props;

    return (
        <Menu.Root
            ids={{ trigger: "kc-current-locale-link" }}
            aria-label={label}
            positioning={{ placement: "bottom-end" }}
        >
            <Menu.Trigger asChild>
                <ChakraButton
                    type="button"
                    variant="ghost"
                    // On the page's background, like the icon button beside it.
                    colorPalette="gray"
                    aria-label={`${label}: ${current.label}`}
                >
                    <Icon name="globe" />
                    {current.label}
                </ChakraButton>
            </Menu.Trigger>
            <Portal>
                <Menu.Positioner>
                    <Menu.Content maxHeight="60vh">
                        {languages.map(({ languageTag, label: languageLabel, href }, index) => (
                            // The entry has an id of Chakra UI's own, which it finds the entry
                            // by; Keycloak's `language-N` is the id of the link.
                            <Menu.Item key={languageTag} value={languageTag} padding="0" onClick={followLink}>
                                <chakra.a
                                    id={`language-${index + 1}`}
                                    href={href}
                                    lang={languageTag}
                                    // Reached with the arrow keys of the menu, like every entry.
                                    tabIndex={-1}
                                    aria-current={languageTag === current.languageTag ? "true" : undefined}
                                    flex="1"
                                >
                                    <Menu.ItemText
                                        display="block"
                                        px="3"
                                        py="2"
                                        fontWeight={
                                            languageTag === current.languageTag ? "semibold" : undefined
                                        }
                                    >
                                        {languageLabel}
                                    </Menu.ItemText>
                                </chakra.a>
                            </Menu.Item>
                        ))}
                    </Menu.Content>
                </Menu.Positioner>
            </Portal>
        </Menu.Root>
    );
}
