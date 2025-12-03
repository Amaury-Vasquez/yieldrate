"use client";
import { HamburgerMenu } from "amvasdev-ui";
import { Menu } from "lucide-react";
import CustomLink from "@/components/CustomLink";
import { SECTION_LINKS } from "@/constants/sections";

const MobileSectionLinks = () => (
  <HamburgerMenu
    icon={Menu}
    position="right"
    className="md:hidden"
    menuClassName="w-52"
  >
    {SECTION_LINKS.slice(1).map((link) => (
      <CustomLink
        key={link.id}
        href={`#${link.id}`}
        variant="ghost"
        size="md"
        className="capitalize justify-start"
        ariaLabel={`Go to ${link.name} section`}
      >
        {link.name}
      </CustomLink>
    ))}
  </HamburgerMenu>
);

export default MobileSectionLinks;
