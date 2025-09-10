import { PAGE_ICON } from "@/constants/pages";
import React from "react";

type Props = {
  page: string;
  slug?: string;
};

const MainBreadCrumb = ({ page, slug }: Props) => {
  return (
    <div className="flex items-center justify-center w-full h-[220px]">
      {page === "Home" && (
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
      {page !== "Home" && (
        <span className="flex items-center gap-3 text-2xl font-semibold">
          <span className="text-4xl">{PAGE_ICON[page.toUpperCase()]}</span>
          <h2 className="capitalize text-2xl font-semibold">{page}</h2>
        </span>
      )}
    </div>
  );
};

export default MainBreadCrumb;
