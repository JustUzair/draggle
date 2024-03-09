"use client";
import { User } from "@clerk/nextjs/server";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { UserButton, currentUser, useUser } from "@clerk/nextjs";
import { ModeToggle } from "@/components/mode-toggle";
type Props = {
  user?: null | User;
};

const Navigation = (props: Props) => {
  const { isSignedIn, user } = useUser();

  return (
    <div className="sticky top-0 left-0 right-0 p-4 flex items-center justify-between z-[1000]">
      <aside className="flex items-center gap-2">
        <Image src="/draggle-logo.png" alt="" width={50} height={50} />
        <span className="text-xl font-bold">draggle.</span>
      </aside>
      <nav className="hidden md:block absolute left-[50%] top-[50%] transform translate-x-[-50%] translate-y-[-50%]">
        <ul className="flex items-center justify-center gap-8">
          <Link href="#">Pricing</Link>
          <Link href="#">About</Link>
          <Link href="#">Docs</Link>
          <Link href="#">Features</Link>
        </ul>
      </nav>
      <aside className="flex items-center gap-2">
        <Link
          href="/agency"
          className="bg-primary transition duration-250 font-semibold text-white text-md px-5 py-2 rounded-md"
        >
          {isSignedIn ? "Enter App" : "Login"}
        </Link>
        <UserButton />
        <ModeToggle />
      </aside>
    </div>
  );
};

export default Navigation;
