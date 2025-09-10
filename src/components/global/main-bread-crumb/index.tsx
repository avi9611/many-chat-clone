import { PAGE_ICON } from "@/constants/pages";
import React from "react";

type Props = {
  page: string;
  slug?: string;
};

const normalizePageKey = (page: string) => {
  switch (page.toLowerCase()) {
    case "automation":
    case "automations":
      return { key: "AUTOMATIONS", label: "Automations" };
    case "integration":
    case "integrations":
      return { key: "INTEGRATIONS", label: "Integrations" };
    case "settings":
      return { key: "SETTINGS", label: "Settings" };
    case "contacts":
      return { key: "CONTACTS", label: "Contacts" };
    case "home":
      return { key: "HOME", label: "Home" };
    default:
      return { key: page.toUpperCase(), label: page.charAt(0).toUpperCase() + page.slice(1) };
  }
};

const MainBreadCrumb = ({ page, slug }: Props) => {
  const { key: normalizedKey, label: displayLabel } = normalizePageKey(page);

  return (
    <div className="flex items-center justify-center w-full h-[220px]">
      {normalizedKey === "HOME" && (
        <div className="flex flex-col items-center justify-center">
          <div className="radial--gradient py-5 lg:py-10 flex flex-col items-center">
            <p className="text-text-secondary text-lg">welcome back</p>
            <h2 className="capitalize text-4xl font-medium">{slug}</h2>
          </div>
          <div className="flex flex-col items-center mt-4">
            <span className="text-5xl">{PAGE_ICON["HOME"]}</span>
            <h2 className="capitalize text-2xl font-semibold mt-2">Home</h2>
          </div>
        </div>
      )}
      {normalizedKey !== "HOME" && (
        <span className="flex items-center gap-3 text-2xl font-semibold">
          <span className="text-4xl">{PAGE_ICON[normalizedKey]}</span>
          <h2 className="capitalize text-2xl font-semibold">{displayLabel}</h2>
        </span>
      )}
    </div>
  );
};

export default MainBreadCrumb;
