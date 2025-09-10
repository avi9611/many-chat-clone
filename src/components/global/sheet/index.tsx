import {
    Sheet as ShadcnSheet,
    SheetContent,
    SheetTrigger,
} from '@/components/ui/sheet'
import React from 'react'

import { SheetTitle, SheetDescription } from "@/components/ui/sheet"

type Props = {
    trigger: React.ReactNode
    children: React.ReactNode
    className?: string
    title?: React.ReactNode
    description?: React.ReactNode
}

const Sheet = ({children, trigger, className, title, description}: Props) => {
  return <ShadcnSheet>
    <SheetTrigger className={className}>
        {trigger}
    </SheetTrigger>
    <SheetContent>
      {title && <SheetTitle>{title}</SheetTitle>}
      {description && <SheetDescription>{description}</SheetDescription>}
      {children}
    </SheetContent>
  </ShadcnSheet>
}

export default Sheet;