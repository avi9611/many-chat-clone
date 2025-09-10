import { INTEGRATION_CARDS } from '@/constants/integration';
import React from 'react'
import IntegrationCard from './_components/integration-card/page';

type Props = {}

const Page = (props: Props) => {
  return (
    <div className="flex flex-col gap-8 md:flex-row md:gap-10">
        {INTEGRATION_CARDS.map((card, key) => (
            <IntegrationCard
            key={key}
            {...card}/>
        ))}
    </div>
  )
}

export default Page;