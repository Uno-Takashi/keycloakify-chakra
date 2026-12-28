import { DataList, List } from "@chakra-ui/react";
import type { DescriptionListProps, ItemListProps } from "../../src/login/ui-contract";

export function DescriptionList(props: DescriptionListProps) {
    const { id, items } = props;

    return (
        <DataList.Root id={id} size="lg" gap="3">
            {items.map(({ key, term, description, descriptionId }) => (
                <DataList.Item key={key}>
                    <DataList.ItemLabel>{term}</DataList.ItemLabel>
                    <DataList.ItemValue id={descriptionId} overflowWrap="anywhere">
                        {description}
                    </DataList.ItemValue>
                </DataList.Item>
            ))}
        </DataList.Root>
    );
}

export function ItemList(props: ItemListProps) {
    const { id, ordered = false, plain = false, className, items } = props;

    return (
        <List.Root
            id={id}
            as={ordered ? "ol" : "ul"}
            className={className}
            gap="2"
            // Chakra UI's own `plain` variant lays every item out as a row for an icon; the
            // items here are text, and Keycloak's script reads them as such.
            {...(plain ? { listStyle: "none" } : { ps: "5" })}
        >
            {items.map(({ key, id: itemId, content }) => (
                <List.Item key={key} id={itemId}>
                    {content}
                </List.Item>
            ))}
        </List.Root>
    );
}
