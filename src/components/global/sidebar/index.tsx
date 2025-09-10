"use client";
import { usePaths } from "@/hooks/user-nav";
import LogoSmall from "@/svgs/logo-small";
import React from "react";
import Items from "./items";
import ClerkAuthState from "../clerk-auth-state";
import UpgradeCard from "./upgrade";
import { SubscriptionPlan } from "../subscription-plan";

type Props = {
  slug?: string;
  page: string;
  mobile?: boolean;
};

const Sidebar = ({ slug, page, mobile }: Props) => {
  const {} = usePaths();
  return (
    <div className={`w-[250px] min-w-[250px] max-w-[250px] shadow-xl relative left-0 ${mobile ? '' : 'hidden lg:block'} bg-gradient-to-b from-[#232946] via-[#171717] to-[#232946] bottom-0 top-0 m-4 rounded-2xl overflow-hidden border border-[#232946]`}>
      <div className="flex flex-col gap-y-6 w-full h-full p-5 bg-[#171717] bg-opacity-95 bg-clip-padding backdrop-filter backdrop-blur-xl">
        <div className="flex flex-col items-center mt-2 mb-8 gap-y-8 flex-1">
          <LogoSmall />
          <div className="flex flex-col w-full gap-y-3 mt-8">
            <Items page={page} slug={slug ?? ""} />
          </div>
        </div>
        <div className="mt-auto flex flex-col items-center pb-2">
          <div className="w-4/5 border-t border-[#2e335a] mb-4"></div>
          <ClerkAuthState />
          <p className="text-white text-xs opacity-70 mt-2">Profile</p>
        </div>
        <SubscriptionPlan type="FREE">
          <div>
            <UpgradeCard />
          </div>
        </SubscriptionPlan>
      </div>
    </div>
  );
};

export default Sidebar;
