import React from 'react'
import PaymentButton from '../payment-button';

type Props = {}

const UpgradeCard = (props: Props) => {
  return (
    <div className="w-full bg-gradient-to-br from-[#232946] to-[#2e335a] rounded-xl p-5 shadow-lg flex flex-col items-center gap-3 border border-[#2e335a]">
      <span className="uppercase text-xs tracking-widest text-[#a5a5f5] font-semibold">Upgrade to</span>
      <span className="text-2xl font-bold text-white drop-shadow">Smart AI</span>
      <p className="text-sm text-[#c7c7ff] text-center leading-relaxed">
        Unlock all features,<br />including <span className="font-semibold text-[#facc15]">AI</span> and more.
      </p>
      <div className="mt-2 w-full flex justify-center">
        <PaymentButton />
      </div>
    </div>
  )
}

export default UpgradeCard;