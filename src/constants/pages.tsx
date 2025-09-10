export const PAGE_BREAD_CRUMBS: string[] = [
    'contacts',
    'automation',
    'integrations',
    'settings'
]

type Props = {
    [page in string]: React.ReactNode
}

export const PAGE_ICON:Props = {
    AUTOMATIONS: <>🤖</>,
    CONTACTS: <>👥</>,
    INTEGRATIONS: <>🔗</>,
    SETTINGS: <>⚙️</>,
    HOME: <>🏠</>,
}