'use client'

import { PAGE_BREAD_CRUMBS } from '@/constants/pages'
import { usePaths } from '@/hooks/user-nav'
import { Menu } from 'lucide-react'
import React from 'react'
import Sheet from '../sheet'
import Sidebar from '../sidebar'
import CreateAutomation from '../create-automation'

type Props = {
    slug: string
}

const Navbar = ({slug}: Props) => {
    const { page } = usePaths();
    const currentPage = PAGE_BREAD_CRUMBS.includes(page) || page == slug

  return currentPage && (
    <div className="w-full flex justify-end items-start px-6 py-4 relative">
        <div className="flex items-center w-full">
            <span className="mr-auto">
                <Sheet
                trigger={<Menu />}
                className='lg:hidden'
                title="Sidebar"
                description="Navigation menu"
                side="left"
                >
                  <Sidebar slug={slug} page={page} mobile={true} />
                </Sheet>
            </span>
            <div className="absolute right-6 top-4">
                <CreateAutomation />
            </div>
        </div>
    </div>
  )
}

export default Navbar;

