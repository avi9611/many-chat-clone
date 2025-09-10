import React from 'react'

type Props = {}

import { redirect } from "next/navigation";

const Page = ({ params }: { params: { slug: string } }) => {
  // Redirect /dashboard/[slug] to /dashboard/[slug]/[slug]
  redirect(`/dashboard/${params.slug}/${params.slug}`);
  return null;
}

export default Page;