"use client"

import React from "react";
import LogInButton from "./LogInButton";
import LogOutButton from "./LogOutButton";
import { StarHalf } from "lucide-react";
import { manageUser } from "../manager/manageUser";

const Header = () => {
  const { user } = manageUser();

  return (
    <header className="max-w-500 px-4 md:px-10 lg:px-18 py-7">
      <div className="flex items-center justify-between bg-white">

        <div className="flex justify-center items-center">
            <StarHalf className="h-6 w-6 text-[#5044E5]" />
            <span className="text-xl leading-tight font-mono font-bold text-[#5044E5]">BLOGPOT</span>
        </div>

        {user ? <LogInButton /> : <LogOutButton />}
      </div>
    </header>
  );
};

export default Header;
