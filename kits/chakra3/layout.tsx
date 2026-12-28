import { Card as ChakraCard, HStack, Separator, Stack as ChakraStack, Text } from "@chakra-ui/react";
import type { CardProps, DividerProps, Gap, StackProps } from "../../src/login/ui-contract";

export function Card(props: CardProps) {
    const { children, footer } = props;

    return (
        <ChakraCard.Root
            variant="elevated"
            // Less room around the content on a phone, where the card is narrow.
            css={{ "--card-padding": { base: "spacing.5", sm: "spacing.8" } }}
        >
            <ChakraCard.Body>{children}</ChakraCard.Body>
            {footer !== undefined && footer !== null && (
                <ChakraCard.Footer justifyContent="center" textAlign="center" borderTopWidth="1px" py="5">
                    {footer}
                </ChakraCard.Footer>
            )}
        </ChakraCard.Root>
    );
}

export function Divider(props: DividerProps) {
    const { children } = props;

    if (children === undefined) {
        return <Separator />;
    }

    return (
        <HStack gap="3">
            <Separator flex="1" />
            <Text flexShrink="0" color="fg.muted" textStyle="sm">
                {children}
            </Text>
            <Separator flex="1" />
        </HStack>
    );
}

/** Chakra UI's spacing scale: 1 is 4 pixels. */
const gaps: Record<Gap, string> = { none: "0", xs: "1", sm: "2", md: "4", lg: "6" };

const alignments = {
    start: "flex-start",
    center: "center",
    end: "flex-end",
    stretch: "stretch",
    baseline: "baseline"
} as const;

const justifications = {
    start: "flex-start",
    center: "center",
    end: "flex-end",
    between: "space-between"
} as const;

export function Stack(props: StackProps) {
    const {
        id,
        as = "div",
        direction = "column",
        gap = "md",
        align,
        justify,
        wrap = false,
        className,
        children
    } = props;

    return (
        <ChakraStack
            id={id}
            as={as}
            direction={direction}
            gap={gaps[gap]}
            align={align === undefined ? undefined : alignments[align]}
            justify={justify === undefined ? undefined : justifications[justify]}
            wrap={wrap ? "wrap" : undefined}
            className={className}
        >
            {children}
        </ChakraStack>
    );
}
