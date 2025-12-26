import { CurrentInternalUser, CurrentUser } from "@stackframe/stack";
import { LogOut } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

interface LoggedMenuProps {
  user: CurrentUser | CurrentInternalUser;
}

const LoggedMenu = ({ user }: LoggedMenuProps) => (
  <ul className="p-2">
    <li>
      <div className="flex items-center gap-3 p-2">
        {user.profileImageUrl ? (
          <Image
            src={user.profileImageUrl}
            alt={user.displayName ?? "User"}
            width={40}
            height={40}
            className="rounded-full"
          />
        ) : (
          <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
            <span className="text-primary font-semibold">
              {(user.displayName ?? user.primaryEmail ?? "U")
                .charAt(0)
                .toUpperCase()}
            </span>
          </div>
        )}
        <div className="flex flex-col overflow-hidden">
          <span className="font-semibold truncate">
            {user.displayName ?? "User"}
          </span>
          {user.primaryEmail ? (
            <span className="text-xs text-base-content/60 truncate">
              {user.primaryEmail}
            </span>
          ) : null}
        </div>
      </div>
    </li>
    <div className="divider my-1" />
    <li>
      <Link
        href="/auth/logout"
        className="flex items-center gap-2 text-error p-2"
        aria-label="Sign out"
      >
        <LogOut className="size-4" />
        Sign Out
      </Link>
    </li>
  </ul>
);

export default LoggedMenu;
