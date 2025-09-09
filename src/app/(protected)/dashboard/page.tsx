import { currentUser } from "@clerk/nextjs/server";
import React from "react";
import { redirect } from "next/navigation";
import Sidebar from "@/components/global/sidebar";

type Props = {};

const Page = async (props: Props) => {
  const user = await currentUser();
  if (!user) {
    redirect("/sign-in");
  }
  return (
    <div className="flex">
      <Sidebar page="home" />
      <div className="flex-1 flex flex-col items-center justify-center min-h-screen">
        <h1 className="text-3xl font-bold mb-4">Dashboard</h1>
        <p className="text-lg text-gray-500">Welcome to your dashboard.</p>
      </div>
    </div>
  );
};

export default Page;
