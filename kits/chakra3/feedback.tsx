import { Alert as ChakraAlert, Center, Spinner as ChakraSpinner } from "@chakra-ui/react";
import type { AlertProps, SpinnerProps } from "../../src/login/ui-contract";

export function Alert(props: AlertProps) {
    const { id, tone, title, children } = props;

    return (
        <ChakraAlert.Root id={id} status={tone} role="alert">
            <ChakraAlert.Indicator />
            <ChakraAlert.Content>
                {title !== undefined && <ChakraAlert.Title>{title}</ChakraAlert.Title>}
                <ChakraAlert.Description>{children}</ChakraAlert.Description>
            </ChakraAlert.Content>
        </ChakraAlert.Root>
    );
}

export function Spinner(props: SpinnerProps) {
    const { label } = props;

    return (
        <Center>
            <output aria-label={label}>
                <ChakraSpinner size="lg" />
            </output>
        </Center>
    );
}
