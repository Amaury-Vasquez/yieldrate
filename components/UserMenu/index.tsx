"use client";
import { useUser } from "@stackframe/stack";
import { HamburgerMenu } from "amvasdev-ui";
import { CircleUserRound } from "lucide-react";
import dynamic from "next/dynamic";
import GuestMenu from "./GuestMenu";
import LoadFallback from "../LoadFallback";

const LoggedMenu = dynamic(() => import("./LoggedMenu"), {
  loading: () => <LoadFallback className="w-52" />,
});

const UserMenu = () => {
  const user = useUser();

  return (
    <HamburgerMenu
      icon={CircleUserRound}
      position="right"
      iconButtonClassName={user ? "text-primary" : "text-base-content/70"}
    >
      {user ? <LoggedMenu user={user} /> : <GuestMenu />}
    </HamburgerMenu>
  );
};

export default UserMenu;
