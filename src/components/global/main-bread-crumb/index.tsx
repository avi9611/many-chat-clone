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
        </div>
      )}
    </div>
  );
};

export default MainBreadCrumb;
