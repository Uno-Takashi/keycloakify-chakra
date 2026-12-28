import { Box } from "@chakra-ui/react";
import type { PageShellProps } from "../../src/login/ui-contract";
import "./shell.css";

export function PageShell(props: PageShellProps) {
    const { settings, brand, toolbar, children } = props;

    return (
        <Box
            className="kc-shell"
            data-kc-page=""
            data-layout={settings.layout}
            bg={{ base: "bg.muted", _dark: "bg" }}
            color="fg"
        >
            <div className="kc-shell__main">
                <div className="kc-shell__toolbar">{toolbar}</div>
                <main className="kc-shell__content">
                    <Box
                        className="kc-shell__brand"
                        id="kc-header-wrapper"
                        textStyle="2xl"
                        fontWeight="semibold"
                    >
                        {brand}
                    </Box>
                    {children}
                </main>
            </div>
            {settings.layout === "split" && settings.sideImageUrl !== undefined && (
                <div
                    className="kc-shell__side"
                    data-kc-side-image=""
                    aria-hidden="true"
                    style={{ backgroundImage: `url(${JSON.stringify(settings.sideImageUrl)})` }}
                />
            )}
        </Box>
    );
}
