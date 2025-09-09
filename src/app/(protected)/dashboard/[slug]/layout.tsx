
import Sidebar from '@/components/global/sidebar'
import React from 'react'

type Props = {
    children: React.ReactNode
    params: { slug: string }
}

const Layout = ({ children, params }: Props) => {
  return (
    <div className='flex'>
      <Sidebar slug={params.slug} page={params.slug} />
      <div className='flex-1'>
        {children}
      </div>
    </div>
  )
}

export default Layout;