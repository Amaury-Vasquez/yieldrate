import Link from "next/link";
import Logo from "@/components/Logo";

const HomeLink = () => (
  <Link
    href="/"
    className="hover:text-primary transition-colors"
    aria-label="Home page"
  >
    <Logo size="sm" />
  </Link>
);

export default HomeLink;
