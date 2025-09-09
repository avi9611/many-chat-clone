"use client";
import { usePaths } from "@/hooks/user-nav";
import React from "react";

type Props = {
  slug?: string;
};

const Sidebar = ({ slug }: Props) => {
  const {} = usePaths();
  return (
    <div className="w-[250px] border-2 relative left-0 block bg-gradient-to-b from-[#768BDD] via-[#171717] to-[#768BDD] bottom-0 top-0 m-3 rounded-3xl overflow-hidden">
      <div className="flex flex-col gap-y-5 w-full h-full p-3 bg-[#171717] bg-opacity-90 bg-clip-padding backdrop-filter backdrop--blur__safari backdrop-blur-3xl">this is sidebar</div>
    </div>
  );
};

export default Sidebar;
