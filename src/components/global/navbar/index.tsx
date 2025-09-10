'use client'

import { PAGE_BREAD_CRUMBS } from '@/constants/pages'
import { usePaths } from '@/hooks/user-nav'
import { Menu } from 'lucide-react'
import React from 'react'
import Sheet from '../sheet'
import Sidebar from '../sidebar'

type Props = {
    slug: string
}

const Navbar = ({slug}: Props) => {
    const { page } = usePaths();
    const currentPage = PAGE_BREAD_CRUMBS.includes(page) || page == slug

  return currentPage && (
    <div>
        <div>
            <span>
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
        </div>
    </div>
  )
}

export default Navbar;

