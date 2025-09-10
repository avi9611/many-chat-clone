import AutomationList from "@/components/global/automation-list";
import CreateAutomation from "@/components/global/create-automation";
import { Check } from "lucide-react";
import React from "react";

type Props = {};

const Page = (props: Props) => {
  return (
    <section className="flex flex-col md:flex-row gap-8 md:gap-10 px-4 py-8 max-w-6xl mx-auto">
      {/* Sidebar: Automation List */}
      <aside className="md:w-1/3 w-full md:border-r border-zinc-200 dark:border-zinc-800 md:pr-8 mb-8 md:mb-0">
        <h1 className="text-2xl font-bold mb-6 text-zinc-900 dark:text-white">Automations</h1>
        <AutomationList />
        <ul className="mt-6 space-y-3">
          {[1, 2, 3].map((item) => (
            <li
              key={item}
              className="py-3 px-4 rounded-lg bg-zinc-50 dark:bg-zinc-900 hover:bg-blue-50 dark:hover:bg-zinc-800 cursor-pointer transition-all flex items-center gap-2 shadow-sm border border-zinc-100 dark:border-zinc-800"
            >
              <span className="w-2 h-2 rounded-full bg-blue-500 inline-block" />
              <span className="font-medium text-zinc-800 dark:text-zinc-200">Automation {item}</span>
            </li>
          ))}
        </ul>
      </aside>
      {/* Main Content: Automations */}
      <main className="flex-1 w-full">
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-zinc-900 dark:text-white mb-2">Live Automations</h2>
          <p className="text-gray-500 dark:text-zinc-400">All the live automations are listed below.</p>
        </div>
        <div className="space-y-6">
          {[1, 2, 3].map((item) => (
            <div
              key={item}
              className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 flex items-center justify-between shadow-sm hover:shadow-md transition-all"
            >
              <div>
                <h3 className="font-medium text-lg text-zinc-900 dark:text-white mb-1">Direct traffic towards website</h3>
                <p className="text-sm text-gray-500 dark:text-zinc-400">October 10th 2025</p>
              </div>
              <span className="flex items-center gap-2">
                <Check className="text-green-500" />
              </span>
            </div>
          ))}
        </div>
        <div className="mt-10 flex justify-end">
          <CreateAutomation />
        </div>
      </main>
    </section>
  );
};

export default Page;
