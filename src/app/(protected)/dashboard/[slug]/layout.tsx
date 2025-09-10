import Navbar from "@/components/global/navbar";
import Sidebar from "@/components/global/sidebar";
import React from "react";

type Props = {
  children: React.ReactNode;
  params: { slug: string };
};

const Layout = ({ children, params }: Props) => {
  return (
    <div className="flex bg-zinc-500 min-h-screen w-full p-4">
      <Sidebar slug={params.slug} page={params.slug} />
      <div className="flex-1 flex flex-col items-center">
        <Navbar slug={params.slug} />
        {children}
      </div>
    </div>
  );
};

export default Layout;
