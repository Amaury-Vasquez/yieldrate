import { Suspense } from "react";
import UserMenu from "@/components/UserMenu";
import HamburgerSectionLinks from "./HamburgerSectionLinks";
import HomeLink from "./HomeLink";

const Navbar = () => (
  <header className="sticky top-0 z-50 shadow-lg bg-base-100/95 backdrop-blur-sm border-b border-base-300">
    <nav className="container mx-auto px-4 max-w-7xl">
      <div className="flex items-center justify-between h-16">
        {/* Logo */}
        <HomeLink />
        <div className="flex gap-4 items-center">
          <HamburgerSectionLinks />
          <Suspense>
            <UserMenu />
          </Suspense>
        </div>
      </div>
    </nav>
  </header>
);

export default Navbar;
