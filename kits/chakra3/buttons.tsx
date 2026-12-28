import { Button as ChakraButton, IconButton as ChakraIconButton, Span } from "@chakra-ui/react";
import type {
    ButtonProps,
    ChoiceButtonProps,
    IconButtonProps,
    LinkButtonProps
} from "../../src/login/ui-contract";
import { Icon } from "./Icon";

const variants = {
    primary: { variant: "solid" },
    default: { variant: "outline" },
    danger: { variant: "solid", colorPalette: "red" },
    // Chakra UI's `ghost` button is bare text until the pointer is over it, and with the grey
    // palette it has the colour of the text around it: underlined, it is seen to be a control.
    text: { variant: "ghost", textDecoration: "underline", textUnderlineOffset: "3px" }
} as const;

/**
 * As large as the fields. A button of Chakra UI has a fixed height and keeps its text on
 * one line; a long translation on a narrow phone needs a second line instead.
 */
const shape = {
    size: "lg",
    height: "auto",
    minHeight: "11",
    paddingBlock: "2",
    whiteSpace: "normal"
} as const;

export function Button(props: ButtonProps) {
    const {
        id,
        variant = "default",
        type = "button",
        name,
        value,
        form,
        formNoValidate,
        disabled,
        block,
        icon,
        tabIndex,
        autoFocus,
        className,
        data,
        onClick,
        children
    } = props;

    return (
        <ChakraButton
            {...variants[variant]}
            {...shape}
            {...data}
            id={id}
            type={type}
            name={name}
            value={value}
            form={form}
            formNoValidate={formNoValidate}
            disabled={disabled}
            width={block === true ? "full" : undefined}
            tabIndex={tabIndex}
            autoFocus={autoFocus}
            className={className}
            aria-label={props["aria-label"]}
            aria-controls={props["aria-controls"]}
            onClick={onClick}
        >
            {icon !== undefined && <Icon name={icon} />}
            {children}
        </ChakraButton>
    );
}

export function LinkButton(props: LinkButtonProps) {
    const { id, href, variant = "default", block, iconNode, tabIndex, children } = props;

    return (
        <ChakraButton asChild {...variants[variant]} {...shape} width={block === true ? "full" : undefined}>
            <a id={id} href={href} tabIndex={tabIndex}>
                {iconNode}
                {children}
            </a>
        </ChakraButton>
    );
}

export function IconButton(props: IconButtonProps) {
    const { id, icon, tabIndex, onClick } = props;

    return (
        <ChakraIconButton
            id={id}
            type="button"
            variant="ghost"
            // Icon buttons stand on the page's background, where the primary colour may be
            // hard to read: they have the colour of the text.
            colorPalette="gray"
            tabIndex={tabIndex}
            aria-label={props["aria-label"]}
            aria-pressed={props["aria-pressed"]}
            onClick={onClick}
        >
            <Icon name={icon} />
        </ChakraIconButton>
    );
}

export function ChoiceButton(props: ChoiceButtonProps) {
    const { id, type = "submit", name, value, icon, disabled, title, description, onClick } = props;

    return (
        <ChakraButton
            id={id}
            type={type}
            name={name}
            value={value}
            disabled={disabled}
            variant="outline"
            width="full"
            height="auto"
            padding="4"
            gap="4"
            justifyContent="flex-start"
            textAlign="start"
            whiteSpace="normal"
            onClick={onClick}
        >
            {icon !== undefined && <Icon name={icon} />}
            <Span display="flex" flexDirection="column" flex="1" minWidth="0" gap="1">
                <Span textStyle="md" fontWeight="semibold">
                    {title}
                </Span>
                {description !== undefined && (
                    <Span textStyle="sm" fontWeight="normal" color="fg.muted">
                        {description}
                    </Span>
                )}
            </Span>
            {/* The arrow points to where the text continues. */}
            <Span display="inline-flex" color="fg.muted" _rtl={{ transform: "scaleX(-1)" }}>
                <Icon name="chevronRight" />
            </Span>
        </ChakraButton>
    );
}
