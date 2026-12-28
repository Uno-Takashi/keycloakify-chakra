import { Icon as ChakraIcon } from "@chakra-ui/react";
import {
    Building2,
    Check,
    ChevronRight,
    Copy,
    Download,
    ExternalLink,
    Eye,
    EyeOff,
    Globe,
    KeyRound,
    Laptop,
    Lock,
    Mail,
    Moon,
    Printer,
    RotateCcw,
    ShieldCheck,
    Smartphone,
    Sun,
    User,
    X
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { IconName, IconProps } from "../../src/login/ui-contract";

const icons: Record<IconName, LucideIcon> = {
    check: Check,
    chevronRight: ChevronRight,
    close: X,
    copy: Copy,
    device: Laptop,
    download: Download,
    external: ExternalLink,
    eye: Eye,
    eyeOff: EyeOff,
    globe: Globe,
    key: KeyRound,
    lock: Lock,
    mail: Mail,
    moon: Moon,
    organization: Building2,
    phone: Smartphone,
    print: Printer,
    restart: RotateCcw,
    shield: ShieldCheck,
    sun: Sun,
    user: User
};

/** Icons are decoration: the text or the accessible name beside them carries the meaning. */
export function Icon(props: IconProps) {
    const { name, size } = props;

    const LucideIcon = icons[name];

    return (
        // Chakra UI's reset makes a bare `<svg>` a block; its `Icon` keeps it in the line of text.
        <ChakraIcon asChild>
            <LucideIcon aria-hidden size={size ?? "1em"} />
        </ChakraIcon>
    );
}
