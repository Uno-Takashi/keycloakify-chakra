import {
    Checkbox as ChakraCheckbox,
    Field as ChakraField,
    Fieldset,
    IconButton as ChakraIconButton,
    Input,
    InputGroup,
    NativeSelect,
    RadioGroup,
    Span,
    Textarea as ChakraTextarea
} from "@chakra-ui/react";
import { useEffect, useId, useRef, useState } from "react";
import type { ComponentProps, ReactNode } from "react";
import type {
    ChoiceInputProps,
    FieldProps,
    PasswordInputProps,
    SelectProps,
    TextareaProps,
    TextInputProps
} from "../../src/login/ui-contract";
import { Icon } from "./Icon";

/** `red.fg`, not Chakra UI's `fg.error`, which has too little contrast in the light scheme (3.8:1). */
const errorColor = "red.fg";

function RequiredMark() {
    return (
        <Span aria-hidden="true" color={errorColor}>
            *
        </Span>
    );
}

/**
 * Chakra UI lays the parts of an error text out in a row. Several errors are separated by
 * line breaks, which only break a line inside one element.
 */
function ErrorContent(props: { children: ReactNode }) {
    return <span>{props.children}</span>;
}

export function Field(props: FieldProps) {
    const {
        htmlFor,
        label,
        required = false,
        error,
        errorId,
        helpBefore,
        helpBeforeId,
        helpAfter,
        helpAfterId,
        hidden = false,
        children
    } = props;

    const hasError = error !== undefined && error !== null && error !== false;

    // Chakra UI gives both helper texts of a field the same id unless they are told apart.
    const ownId = useId();
    const beforeId = helpBeforeId ?? `${ownId}help-before`;

    // Chakra UI's own styles would show the field again: `display` beats the attribute.
    const hiddenProps = hidden ? ({ hidden: true, display: "none" } as const) : undefined;

    // A label without a control of its own names a group of controls: a `fieldset`.
    if (htmlFor === undefined && label !== undefined) {
        const groupErrorId = errorId ?? `${ownId}error`;
        const afterId = helpAfterId ?? `${ownId}help-after`;

        return (
            <Fieldset.Root
                {...hiddenProps}
                size="sm"
                invalid={hasError}
                minWidth="0"
                // Chakra UI only describes the group by texts that carry its own ids.
                aria-describedby={
                    [
                        helpBefore !== undefined && beforeId,
                        hasError && groupErrorId,
                        helpAfter !== undefined && afterId
                    ]
                        .filter(Boolean)
                        .join(" ") || undefined
                }
            >
                <Fieldset.Legend>
                    {label}
                    {required && (
                        <>
                            {" "}
                            <RequiredMark />
                        </>
                    )}
                </Fieldset.Legend>
                {helpBefore !== undefined && (
                    <Fieldset.HelperText id={beforeId} textStyle="xs">
                        {helpBefore}
                    </Fieldset.HelperText>
                )}
                <Fieldset.Content>{children}</Fieldset.Content>
                {hasError && (
                    <Fieldset.ErrorText id={groupErrorId} color={errorColor} textStyle="xs">
                        <ErrorContent>{error}</ErrorContent>
                    </Fieldset.ErrorText>
                )}
                {helpAfter !== undefined && (
                    <Fieldset.HelperText id={afterId} textStyle="xs">
                        {helpAfter}
                    </Fieldset.HelperText>
                )}
            </Fieldset.Root>
        );
    }

    return (
        <ChakraField.Root
            {...hiddenProps}
            // The control takes its id, its invalid state and `aria-describedby` from here.
            ids={{ control: htmlFor, errorText: errorId, helperText: helpAfterId }}
            invalid={hasError}
        >
            {label !== undefined && (
                <ChakraField.Label>
                    {label}
                    {required && <RequiredMark />}
                </ChakraField.Label>
            )}
            {helpBefore !== undefined && (
                <ChakraField.HelperText id={beforeId}>{helpBefore}</ChakraField.HelperText>
            )}
            {children}
            {hasError && (
                <ChakraField.ErrorText color={errorColor}>
                    <ErrorContent>{error}</ErrorContent>
                </ChakraField.ErrorText>
            )}
            {helpAfter !== undefined && <ChakraField.HelperText>{helpAfter}</ChakraField.HelperText>}
        </ChakraField.Root>
    );
}

export function TextInput(props: TextInputProps) {
    const { invalid = false, data, size, ...rest } = props;

    return (
        <Input
            {...rest}
            {...data}
            size="lg"
            // `size` is the size of the component in Chakra UI; the attribute is `htmlSize`.
            htmlSize={size}
            aria-invalid={invalid ? true : undefined}
        />
    );
}

export function PasswordInput(props: PasswordInputProps) {
    const { invalid = false, data, showLabel, hideLabel, toggleTabIndex, ...rest } = props;

    const [isRevealed, setIsRevealed] = useState(false);

    return (
        <InputGroup
            endElement={
                // Chakra UI has no password field among its components: an input with a
                // button at its end, which the Tab key stops at.
                <ChakraIconButton
                    type="button"
                    variant="ghost"
                    size="sm"
                    marginEnd="-2"
                    tabIndex={toggleTabIndex}
                    aria-label={isRevealed ? hideLabel : showLabel}
                    aria-controls={rest.id}
                    aria-pressed={isRevealed}
                    onClick={() => setIsRevealed(current => !current)}
                >
                    <Icon name={isRevealed ? "eyeOff" : "eye"} />
                </ChakraIconButton>
            }
        >
            <Input
                {...rest}
                {...data}
                size="lg"
                type={isRevealed ? "text" : "password"}
                aria-invalid={invalid ? true : undefined}
            />
        </InputGroup>
    );
}

export function Textarea(props: TextareaProps) {
    const { invalid = false, data, ...rest } = props;

    return <ChakraTextarea {...rest} {...data} size="lg" aria-invalid={invalid ? true : undefined} />;
}

/**
 * A select with several rows is a list: as high as its rows, without the arrow. Chakra UI
 * paints the options for the menu of a closed select, which hides the browser's mark on
 * the chosen rows of a list; the browser's own background comes back.
 */
const listStyles = {
    height: "auto",
    paddingBlock: "2",
    paddingEnd: "4",
    css: { "& > option": { background: "revert" } }
} as const;

/** Chakra UI's native select: a real `<select>`, which the browser posts with the form. */
export function Select(props: SelectProps) {
    const {
        id,
        name,
        options,
        multiple = false,
        value,
        allowEmpty = false,
        disabled,
        invalid = false,
        size,
        data,
        onChange,
        onBlur
    } = props;

    const values = typeof value === "string" ? (value === "" ? [] : [value]) : value;

    // With several rows the browser draws a list instead of a field that opens.
    const isList = multiple || (size !== undefined && size > 1);

    return (
        <NativeSelect.Root size="lg" disabled={disabled} invalid={invalid}>
            <NativeSelect.Field
                {...data}
                id={id}
                name={name}
                multiple={multiple}
                // Inside a field Chakra UI ignores `disabled` on the root. Its select does not
                // declare the attribute, but passes it on to the element.
                {...({ disabled } as object)}
                htmlSize={size}
                value={multiple ? values : (values[0] ?? "")}
                aria-invalid={invalid ? true : undefined}
                aria-describedby={props["aria-describedby"]}
                {...(isList && listStyles)}
                onChange={event =>
                    onChange(
                        multiple
                            ? Array.from(event.target.selectedOptions, option => option.value)
                            : event.target.value
                    )
                }
                onBlur={onBlur}
            >
                {/* oxlint-disable-next-line jsx-a11y/control-has-associated-label -- the choice of nothing has no text, as in Keycloak's own page */}
                {allowEmpty && !multiple && <option value="" />}
                {options.map(option => (
                    <option key={option.value} value={option.value}>
                        {option.label}
                    </option>
                ))}
            </NativeSelect.Field>
            {!isList && <NativeSelect.Indicator />}
        </NativeSelect.Root>
    );
}

export function Checkbox(props: ChoiceInputProps) {
    const {
        id,
        name,
        value,
        checked,
        defaultChecked,
        disabled,
        invalid = false,
        tabIndex,
        onChange,
        onBlur,
        children
    } = props;

    return (
        <ChakraCheckbox.Root
            // The id belongs to the input, which is what the page, its label and scripts look for.
            {...(id !== undefined && { ids: { hiddenInput: id } })}
            {...(value !== undefined && { value })}
            name={name}
            checked={checked}
            defaultChecked={defaultChecked}
            disabled={disabled}
            invalid={invalid}
            alignItems="flex-start"
            onCheckedChange={details => onChange?.(details.checked === true)}
        >
            <ChakraCheckbox.HiddenInput tabIndex={tabIndex} onBlur={onBlur} />
            <ChakraCheckbox.Control />
            <ChakraCheckbox.Label>{children}</ChakraCheckbox.Label>
        </ChakraCheckbox.Root>
    );
}

/**
 * The element of a group of one radio, without what would announce it as a group.
 * See `Radio`.
 */
function Ungrouped(props: ComponentProps<"div">) {
    const { role: _role, "aria-labelledby": _labelledBy, "aria-orientation": _orientation, ...rest } = props;

    return <div {...rest} />;
}

/**
 * Chakra UI only has radios inside a `RadioGroup` that knows all of them, but the contract's
 * radios stand alone and are held together by their `name`, as in HTML. Each radio is
 * therefore a group of its own, and this component keeps the state: the browser releases
 * the other radios of the name without telling them, so each one listens for changes.
 */
export function Radio(props: ChoiceInputProps) {
    const {
        id,
        name,
        value = "on",
        checked,
        defaultChecked,
        disabled,
        invalid = false,
        tabIndex,
        onChange,
        onBlur,
        children
    } = props;

    const ownId = useId();
    const inputId = id ?? `${ownId}input`;
    const labelId = `${ownId}label`;

    const inputRef = useRef<HTMLInputElement>(null);

    const [isCheckedInternally, setIsCheckedInternally] = useState(defaultChecked ?? false);

    const isControlled = checked !== undefined;

    useEffect(() => {
        if (isControlled || name === undefined) {
            return;
        }

        const follow = (event: Event) => {
            const own = inputRef.current;
            const changed = event.target;

            if (
                own !== null &&
                changed instanceof HTMLInputElement &&
                changed !== own &&
                changed.type === "radio" &&
                changed.name === name &&
                changed.form === own.form &&
                changed.checked
            ) {
                setIsCheckedInternally(false);
            }
        };

        document.addEventListener("change", follow);

        return () => document.removeEventListener("change", follow);
    }, [isControlled, name]);

    return (
        <RadioGroup.Root
            asChild
            name={name}
            value={(isControlled ? checked : isCheckedInternally) ? value : null}
            disabled={disabled}
            invalid={invalid}
            ids={{ itemHiddenInput: () => inputId, itemLabel: () => labelId }}
            onValueChange={details => {
                const isChecked = details.value === value;

                setIsCheckedInternally(isChecked);
                onChange?.(isChecked);
            }}
        >
            <Ungrouped>
                <RadioGroup.Item value={value} alignItems="flex-start">
                    <RadioGroup.ItemHiddenInput
                        ref={inputRef}
                        // Without a name Chakra UI would post the radio under a name of its own.
                        name={name ?? ""}
                        tabIndex={tabIndex}
                        onBlur={onBlur}
                    />
                    <RadioGroup.ItemIndicator />
                    <RadioGroup.ItemText>{children}</RadioGroup.ItemText>
                </RadioGroup.Item>
            </Ungrouped>
        </RadioGroup.Root>
    );
}
