"use client";
import { usePaths } from "@/hooks/user-nav";
import { cn } from "@/lib/utils";
import { Link } from "lucide-react";
import React from "react";

type Props = {};

const AutomationList = (props: Props) => {
  const { pathname } = usePaths();

  return (
    <div className="max-w-xl mx-auto">
      <Link href={`${pathname}/1223335`} className="block group">
        <div className="bg-white dark:bg-zinc-900 rounded-xl shadow-md p-6 mb-4 transition-all border border-zinc-200 dark:border-zinc-800 hover:shadow-lg hover:border-blue-400 focus-within:ring-2 focus-within:ring-blue-400">
          <h2 className="text-lg font-bold text-zinc-900 dark:text-white mb-1 group-hover:text-blue-600 transition-colors">
            Automation Name
          </h2>
          <p className="text-zinc-600 dark:text-zinc-300 mb-3">
            This is from the comment
          </p>
          <div className="flex flex-wrap gap-2 mb-3">
            {/* Tag element */}
            <span
              className="inline-block px-3 py-1 rounded-full bg-gradient-to-r from-blue-500 to-indigo-600 text-white text-xs font-medium shadow-sm hover:from-blue-600 hover:to-indigo-700 focus:outline-none focus:ring-2 focus:ring-blue-400 transition-all cursor-pointer"
              tabIndex={0}
              aria-label="Get started tag"
              role="button"
            >
              get started
            </span>
          </div>
          <div className="mb-3">
            {/* Keywords section */}
            <span className="inline-block px-3 py-1 rounded-full bg-zinc-100 dark:bg-zinc-800 text-zinc-500 dark:text-zinc-400 text-xs font-medium">
              No key words
            </span>
          </div>
          <div className="flex items-center justify-between mt-4">
            <p className="text-xs text-zinc-400">September 5th 2025</p>
            <button
              type="button"
              className="ml-2 px-4 py-2 rounded-lg bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-semibold shadow hover:from-blue-600 hover:to-indigo-700 focus:outline-none focus:ring-2 focus:ring-blue-400 transition-all text-sm"
              aria-label="Open automation"
            >
              Open
            </button>
          </div>
        </div>
      </Link>
    </div>
  );
};

export default AutomationList;
