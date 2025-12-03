import CustomLink from "@/components/CustomLink";
import { SECTION_LINKS } from "@/constants/sections";

const SectionLinks = () => (
  /* Desktop Navigation */
  <div className="hidden md:flex items-center gap-1">
    {SECTION_LINKS.slice(1).map((link) => (
      <CustomLink
        key={link.id}
        href={`#${link.id}`}
        variant="ghost"
        size="sm"
        className="capitalize"
        ariaLabel={`Go to ${link.name} section`}
      >
        {link.name}
      </CustomLink>
    ))}
  </div>
);

export default SectionLinks;
