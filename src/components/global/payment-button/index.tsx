import { Button } from '@/components/ui/button'
import React from 'react'

type Props = {}

const PaymentButton = (props: Props) => {
  return (
    <Button
      className="w-full bg-gradient-to-r from-[#facc15] to-[#fbbf24] text-[#232946] font-bold py-2 px-4 rounded-lg shadow hover:from-[#fbbf24] hover:to-[#facc15] transition-all duration-200 text-base flex items-center justify-center gap-2"
      size="lg"
    >
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path d="M12 8v8m0 0l-3-3m3 3l3-3" strokeLinecap="round" strokeLinejoin="round"/>
        <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" />
      </svg>
      Upgrade Now
    </Button>
  )
}

export default PaymentButton;