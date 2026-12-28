import { Code, Heading as ChakraHeading, Link as ChakraLink, Text as ChakraText } from "@chakra-ui/react";
import type { CodeBlockProps, HeadingProps, LinkProps, TextProps } from "../../src/login/ui-contract";

/** The page is a small card: its title is as large as the name of the realm above it. */
const headingSizes = { 1: "2xl", 2: "xl", 3: "lg" } as const;

export function Heading(props: HeadingProps) {
    const { id, level, children } = props;

    return (
        <ChakraHeading id={id} as={`h${level}`} size={headingSizes[level]} overflowWrap="anywhere">
            {children}
        </ChakraHeading>
    );
}

/**
 * Not `fg.error`, `fg.success` and `fg.warning`: in the light scheme they have too little
 * contrast for text (3.8:1 and less). The `fg` of the palettes is what Chakra UI itself
 * writes alerts in.
 */
const tones = {
    default: undefined,
    info: undefined,
    muted: "fg.muted",
    success: "green.fg",
    warning: "orange.fg",
    error: "red.fg"
} as const;

export function Text(props: TextProps) {
    const { id, as = "span", tone = "default", size = "md", strong, live, className, children } = props;

    return (
        <ChakraText
            id={id}
            as={as}
            className={className}
            color={tones[tone]}
            textStyle={size === "sm" ? "sm" : undefined}
            fontWeight={strong === true ? "semibold" : undefined}
            aria-live={live === true ? "polite" : undefined}
        >
            {children}
        </ChakraText>
    );
}

export function Link(props: LinkProps) {
    const { id, href, tabIndex, external = false, onClick, children } = props;

    return (
        <ChakraLink
            id={id}
            href={href}
            // Underlined, and in the full colour of the link (Chakra UI draws the line at a
            // fifth of it): with its grey palette a link has the colour of the text.
            variant="underline"
            textDecorationColor="currentColor"
            tabIndex={tabIndex}
            aria-label={props["aria-label"]}
            onClick={onClick}
            {...(external && { target: "_blank", rel: "noopener noreferrer" })}
        >
            {children}
        </ChakraLink>
    );
}

export function CodeBlock(props: CodeBlockProps) {
    const { id, children } = props;

    return (
        <Code
            id={id}
            as="pre"
            variant="surface"
            // A code is read letter by letter: in the colour of the text, not the primary one.
            colorPalette="gray"
            size="lg"
            display="block"
            width="full"
            px="4"
            py="3"
            textStyle="md"
            whiteSpace="pre-wrap"
            overflowWrap="anywhere"
        >
            {children}
        </Code>
    );
}
