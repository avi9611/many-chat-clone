"use client"
import { SignIn, useUser } from '@clerk/nextjs'
import { useRouter } from 'next/navigation'
import React, { useEffect } from 'react'

type Props = {}

const Page = (props: Props) => {
  const { isSignedIn } = useUser()
  const router = useRouter()

  useEffect(() => {
    if (isSignedIn) {
      router.replace('/dashboard')
    }
  }, [isSignedIn, router])

  if (isSignedIn) return null
  return <SignIn />
}

export default Page;