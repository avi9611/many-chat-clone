import { v4 as uuid } from 'uuid'

export type FieldProps = {
    label: string
    id: string
}

type SideBarProps = {
    icon: React.ReactNode
} & FieldProps

export const SIDEBAR_MENU: SideBarProps[] = [
    {
        id: uuid(),
        label: 'home',
        icon: (
            <svg width="20" height="20" fill="none" viewBox="0 0 20 20">
                <path d="M3 9.5L10 3l7 6.5V17a1 1 0 0 1-1 1h-3v-4H7v4H4a1 1 0 0 1-1-1V9.5z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
            </svg>
        )
    },
    {
        id: uuid(),
        label: 'automations',
        icon: (
            <svg width="20" height="20" fill="none" viewBox="0 0 20 20">
                <circle cx="10" cy="10" r="8" stroke="currentColor" strokeWidth="1.5"/>
                <path d="M10 6v4l3 2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
        )
    },
    {
        id: uuid(),
        label: 'integrations',
        icon: (
            <svg width="20" height="20" fill="none" viewBox="0 0 20 20">
                <rect x="3" y="8" width="4" height="4" rx="1" stroke="currentColor" strokeWidth="1.5"/>
                <rect x="13" y="8" width="4" height="4" rx="1" stroke="currentColor" strokeWidth="1.5"/>
                <path d="M7 10h6" stroke="currentColor" strokeWidth="1.5"/>
            </svg>
        )
    },
    {
        id: uuid(),
        label: 'settings',
        icon: (
            <svg width="20" height="20" fill="none" viewBox="0 0 20 20">
                <circle cx="10" cy="10" r="3" stroke="currentColor" strokeWidth="1.5"/>
                <path d="M10 2v2M10 16v2M2 10h2M16 10h2M4.93 4.93l1.42 1.42M13.65 13.65l1.42 1.42M4.93 15.07l1.42-1.42M13.65 6.35l1.42-1.42" stroke="currentColor" strokeWidth="1.5"/>
            </svg>
        )
    }
]
