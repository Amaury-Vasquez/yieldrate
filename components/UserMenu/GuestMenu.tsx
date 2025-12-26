"use client";
import { LogIn, UserPlus } from "lucide-react";
import Link from "next/link";

const GUEST_LINKS = [
  {
    Icon: LogIn,
    path: "/auth/login",
    label: "Sign In",
  },
  {
    Icon: UserPlus,
    path: "/auth/register",
    label: "Create Account",
  },
];

const GuestMenu = () => (
  <ul className="w-52 flex flex-col">
    {GUEST_LINKS.map(({ Icon, path, label }) => (
      <li key={path}>
        <Link
          href={path}
          className="flex items-center gap-2 p-4 font-medium"
          aria-label={label}
        >
          <Icon className="size-4" strokeWidth={2.5} />
          {label}
        </Link>
      </li>
    ))}
  </ul>
);

export default GuestMenu;
