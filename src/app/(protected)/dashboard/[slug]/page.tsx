import React from 'react'

type Props = {}

const Page = (props: Props) => {
  // Only render Dashboard for the base slug route, not for subpages like /settings, /automations, etc.
  // Next.js will only render this file for /dashboard/[slug], not for nested routes.
  return null;
}

export default Page;