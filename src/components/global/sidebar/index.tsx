"use client";
import { usePaths } from "@/hooks/user-nav";
import LogoSmall from "@/svgs/logo-small";
import React from "react";
import Items from "./items";

type Props = {
  slug?: string;
  page: string;
};

const Sidebar = ({ slug, page }: Props) => {
  const {} = usePaths();
  return (
    <div className="w-[250px] min-w-[250px] max-w-[250px] border-2 relative left-0 block bg-gradient-to-b from-[#768BDD] via-[#171717] to-[#768BDD] bottom-0 top-0 m-3 rounded-3xl overflow-hidden">
      <div className="flex flex-col gap-y-5 w-full h-full p-3 bg-[#171717] bg-opacity-90 bg-clip-padding backdrop-filter backdrop--blur__safari backdrop-blur-3xl">
        <div className="flex flex-col items-center mt-3 mb-10 gap-y-8">
          <LogoSmall />
          <div className="flex flex-col w-full gap-y-2 mt-8">
            <Items page={page} slug={slug ?? ""} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
