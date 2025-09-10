import { Button } from '@/components/ui/button';
import React from 'react'
import Loader from '../loader';

type Props = {}

const CreateAutomation = (props: Props) => {
  return (
    <Button
      className="lg:px-10 py-4 rounded-full shadow-lg bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-semibold hover:from-blue-600 hover:to-indigo-700 transition-all duration-200 border-2 border-white/80"
    >
      <Loader state={false}>
        <p className="lg:inline hidden tracking-wide text-lg">Create an Automation</p>
      </Loader>
    </Button>
  )
}

export default CreateAutomation;