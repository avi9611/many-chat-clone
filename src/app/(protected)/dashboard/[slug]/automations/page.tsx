import AutomationList from '@/components/global/automation-list';
import CreateAutomation from '@/components/global/create-automation';
import { Check } from 'lucide-react';
import React from 'react'

type Props = {}

const Page = (props: Props) => {
  return (
    <div className="flex gap-6">
        {/* Left: Automation List */}
        <div className="w-1/3 border-r pr-4">
            <div className="font-semibold mb-4">
              <AutomationList />
            </div>
            <ul>
                {[1,2,3].map((item) => (
                    <li
                        key={item}
                        className="py-2 px-3 rounded hover:bg-gray-100 cursor-pointer mb-2"
                    >
                        Automation {item}
                    </li>
                ))}
            </ul>
        </div>
        {/* Right: Automations */}
        <div className="flex-1 pl-4">
            <div>
                <h2 className="font-semibold">Automations</h2>
                <p className="mb-4 text-gray-500">All the live automations</p>
            </div>
            <div>
                {[1,2,3].map((item) => (
                    <div
                        key={item}
                        className="border-b border-gray-200 py-4 flex items-center justify-between"
                    >
                        <div>
                            <h3 className="font-medium">Direct traffic towards website</h3>
                            <p className="text-sm text-gray-500">October 10th 2025</p>
                        </div>
                        <Check />
                    </div>
                ))}
            </div>
            <CreateAutomation />
        </div>
    </div>
  )
}

export default Page;