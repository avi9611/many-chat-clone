import { Button } from '@/components/ui/button';
import React from 'react'
import Loader from '../loader';

type Props = {}

const CreateAutomation = (props: Props) => {
  return (
    <Button
      className="flex items-center gap-2 px-6 py-3 rounded-lg bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-semibold shadow-md hover:from-blue-600 hover:to-indigo-700 transition-all duration-200"
    >
      <Loader state={false}>
        <span className="flex items-center gap-2">
          {/* Plus icon */}
          <svg width="20" height="20" fill="none" viewBox="0 0 20 20">
            <circle cx="10" cy="10" r="10" fill="white" fillOpacity="0.15"/>
            <path d="M10 5v10M5 10h10" stroke="white" strokeWidth="2" strokeLinecap="round"/>
          </svg>
          Create an Automation
        </span>
      </Loader>
    </Button>
  );
}

export default CreateAutomation;
