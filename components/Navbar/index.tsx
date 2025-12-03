import HomeLink from "./HomeLink";
import MobileSectionLinks from "./MobileSectionLinks";
import SectionLinks from "./SectionLinks";

const Navbar = () => (
  <header className="sticky top-0 z-50 shadow-lg bg-base-100/95 backdrop-blur-sm border-b border-base-300">
    <nav className="container mx-auto px-4 max-w-7xl">
      <div className="flex items-center justify-between h-16">
        {/* Logo */}
        <HomeLink />
        <SectionLinks />
        <MobileSectionLinks />
      </div>
    </nav>
  </header>
);

export default Navbar;
